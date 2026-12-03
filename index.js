/**
 * Host half of the directory model guard.
 *
 * The durable whitelist is this plugin entry's `rules` configuration. It is
 * declared volatile so the running Settings page and the Workspace shortcut
 * dialog can edit it through `ctx.configForms` without remounting the plugin;
 * the config editor writes it into the active profile, so every browser that
 * connects to the profile sees the same rules.
 *
 * The schema builder is resolved from the running DSH installation rather than
 * from this linked package's own node_modules. The package is a workspace link,
 * so a bare import would resolve from the workspace and miss the DSH
 * installation where the shipped schema package lives.
 */
import { createRequire } from 'node:module'
import { existsSync, realpathSync } from 'node:fs'
import { dirname, join } from 'node:path'

/** Candidate directories to resolve a DSH-shipped package from. */
function resolutionBases() {
  const bases = []
  if (typeof process.env.DSH_INSTALL_DIR === 'string' && process.env.DSH_INSTALL_DIR !== '') {
    bases.push(process.env.DSH_INSTALL_DIR)
  }
  if (typeof process.argv[1] === 'string' && process.argv[1] !== '') {
    let entry = process.argv[1]
    try {
      entry = realpathSync(entry)
    } catch {
      // Keep the reported path; resolving from its directory may still work.
    }
    let current = dirname(entry)
    for (let depth = 0; depth < 8; depth += 1) {
      bases.push(current)
      const parent = dirname(current)
      if (parent === current) break
      current = parent
    }
  }
  bases.push(process.cwd())
  return [...new Set(bases.filter((base) => existsSync(base)))]
}

/** Resolve a package shipped with DSH from the running installation. */
function fromInstallation(specifier) {
  for (const base of resolutionBases()) {
    try {
      const req = createRequire(join(base, 'noop.js'))
      return req(req.resolve(specifier))
    } catch {
      // Try the next candidate; the final miss raises the diagnostic below.
    }
  }
  throw new Error(`dsh-model-guard: cannot resolve ${specifier} from the running DSH installation`)
}

const z = fromInstallation('@deepseek-ai/schemastery')

/** One directory's allow-list, stored in the profile's plugin configuration. */
export const Config = z.object({
  /**
   * Directory rules. A rule applies to its directory and every descendant;
   * the deepest matching directory wins. An empty `models` list blocks every
   * model in that directory. No matching rule leaves the folder unrestricted.
   */
  rules: z.array(z.object({
    /** Absolute folder path, normalized by the Client to forward slashes. */
    directory: z.string(),
    /** Allowed model keys: `provider/model`, bare model id, `provider/*`, or `*`. */
    models: z.array(z.string()),
  })).default([]).volatile(),
})


/**
 * Normalize a directory path the same way the Client does.
 * @param {unknown} input - stored or candidate path.
 * @returns {string} normalized path, or an empty string.
 */
function normalizeDirectory(input) {
  if (typeof input !== 'string') return ''
  let value = input.trim().replace(/\\/gu, '/')
  if (value === '') return ''
  value = value.replace(/\/+/gu, '/')
  if (/^[A-Za-z]:\//u.test(value)) value = value[0].toUpperCase() + value.slice(1)
  if (value.length > 1 && value.endsWith('/') && !/^[A-Za-z]:\/$/u.test(value)) value = value.slice(0, -1)
  return value
}

/**
 * Whether one working directory falls inside a rule directory.
 * @param {string} directory - normalized working directory.
 * @param {string} ruleDirectory - normalized rule directory.
 * @returns {boolean} whether the rule applies.
 */
function isWithin(directory, ruleDirectory) {
  const dir = /^[A-Za-z]:\//u.test(directory) ? directory.toLowerCase() : directory
  const rule = /^[A-Za-z]:\//u.test(ruleDirectory) ? ruleDirectory.toLowerCase() : ruleDirectory
  if (dir === rule) return true
  return dir.startsWith(rule.endsWith('/') ? rule : `${rule}/`)
}

/**
 * Normalize the Host rule list read from the live Config reference.
 * @param {unknown} source - Config value.
 * @returns {Array<{ directory: string, models: string[] }>} normalized rules.
 */
function normalizeRules(source) {
  if (!Array.isArray(source)) return []
  const rules = []
  for (const row of source) {
    if (row === null || typeof row !== 'object') continue
    const directory = normalizeDirectory(row.directory)
    if (directory === '') continue
    const models = Array.isArray(row.models)
      ? [...new Set(row.models.filter(model => typeof model === 'string').map(model => model.trim()).filter(Boolean))]
      : []
    rules.push({ directory, models })
  }
  return rules
}

/**
 * Pick the deepest matching rule for one working directory.
 * @param {Array<{ directory: string, models: string[] }>} rules - normalized rules.
 * @param {string} cwd - effective working directory.
 * @returns {{ directory: string, models: string[] } | undefined} matching rule.
 */
function findRule(rules, cwd) {
  const directory = normalizeDirectory(cwd)
  if (directory === '') return undefined
  let found
  for (const rule of rules) {
    if (!isWithin(directory, rule.directory)) continue
    if (found === undefined || rule.directory.length > found.directory.length) found = rule
  }
  return found
}

/**
 * Whether one model selection is allowed by a rule.
 * @param {{ models: string[] }} rule - matching rule.
 * @param {{ provider: string, model: string }} selection - active selection.
 * @returns {boolean} whether the model is allowed.
 */
function isAllowed(rule, selection) {
  const key = `${selection.provider}/${selection.model}`
  return rule.models.some((entry) => {
    return entry === '*'
      || entry === key
      || entry === selection.model
      || entry === `${selection.provider}/*`
  })
}

/**
 * Read the live rules from this plugin entry's Config reference.
 * @param {unknown} config - Host plugin Config.
 * @returns {Array<{ directory: string, models: string[] }>} normalized rules.
 */
function readRules(config) {
  if (config === null || typeof config !== 'object') return []
  const field = config.rules
  const value = field !== null && typeof field === 'object' && typeof field.get === 'function'
    ? field.get()
    : field
  return normalizeRules(value)
}

/**
 * Host-side safety net: reject a model step whose active model is not allowed
 * in the Session's effective directory. This uses only DSH's public
 * `agent/pre-step` waterfall and the working-directory service.
 *
 * This guard runs after prompt admission: the prompt RPC may already have
 * acknowledged the message before the step is rejected. It prevents the model
 * request itself; the Client composer guard remains the user-facing rejection.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host plugin context.
 * @param {unknown} config - Host plugin Config.
 */
export function apply(ctx, config) {
  ctx.inject(['workingDirectory'], (scope) => {
    scope.effect(() => scope.on('agent/pre-step', (payload, next) => {
      const rules = readRules(config)
      if (rules.length === 0) return next()
      const selection = payload.modelSelection
      if (selection === null || typeof selection !== 'object'
        || typeof selection.provider !== 'string' || typeof selection.model !== 'string') return next()
      let cwd
      try {
        cwd = scope.workingDirectory.get(payload.agent.session)
      } catch {
        return next()
      }
      const rule = findRule(rules, cwd)
      if (rule === undefined || isAllowed(rule, selection)) return next()
      scope.logger.warn(
        `model-guard: blocked ${selection.provider}/${selection.model} in ${cwd} (rule ${rule.directory})`,
      )
      return { kind: 'reject' }
    }), 'model-guard: host pre-step gate')
  })
}
