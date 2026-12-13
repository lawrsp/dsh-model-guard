window.__ModuleLoader__.load({
  id: 'dsh-model-guard',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /** Locale namespace owned by this plugin. */
    const NS = 'modelGuard'

    /** Host plugin entry id; the config form namespace is the entry id. */
    const ENTRY_ID = 'dsh-model-guard'

    /** Simplified Chinese copy. */
    const zh = {
      nav: '模型守卫',
      title: '模型守卫',
      intro: '为每个目录设定可用的模型。最深的匹配规则会作用于该目录及所有子目录；没有规则的目录不受限制。',
      addRule: '添加目录规则',
      addTitle: '新建目录规则',
      editTitle: '编辑目录规则',
      directory: '目录',
      directoryHint: '请填写绝对路径；正反斜杠均可，保存时会统一为正斜杠。',
      directoryPlaceholder: '/home/me/project',
      useCurrent: '使用当前工作区',
      noCurrent: '当前没有可用的工作区目录',
      allowedModels: '可用模型',
      modelsHint: '可多选。留空表示该目录禁止使用任何模型。',
      loadingModels: '正在加载模型目录…',
      catalogError: '无法加载模型目录：{message}。仍可手动添加模型 ID。',
      noCatalogModels: '当前部署没有可用模型，请手动添加模型 ID。',
      manualPlaceholder: 'provider/model 或 model',
      add: '添加',
      save: '保存规则',
      cancel: '取消',
      edit: '编辑',
      remove: '删除',
      noRules: '还没有目录规则，所有目录均不受限制。',
      modelCount: '{count} 个模型',
      noneAllowed: '未允许任何模型——该目录将无法发送。',
      selectedModels: '已选模型',
      saved: '规则已保存。',
      removed: '规则已删除。',
      errorDirectory: '请输入目录路径。',
      errorAbsolute: '请输入绝对路径，例如 /home/me/project 或 C:/work/project。',
      errorDuplicate: '该目录已有规则，请直接编辑已有规则。',
      errorWrite: '无法保存规则：{message}',
      loadingRules: '正在加载规则…',
      unavailable: 'Host 未提供此插件的配置，无法读取或保存规则。',
      readOnly: '当前部署的设置是只读的，无法在此修改规则。',
      saving: '正在保存…',
      badge: '模型受限',
      blockedModel: '当前目录 {directory} 不允许使用模型 {model}。请切换模型，或修改“设置 > 模型守卫”。',
      blockedEmpty: '当前目录 {directory} 未允许任何模型。请在“设置 > 模型守卫”中添加。',
      menuSetRules: '设置模型白名单',
      menuEditRules: '编辑模型白名单',
      dialogTitle: '目录模型白名单',
      dialogDescription: '为 {name} 设置可用模型。规则会作用于该目录及所有子目录。',
      dialogDelete: '删除规则',
      dialogClose: '关闭',
      dialogInherited: '当前继承自 {directory} 的规则；保存后会在本目录创建一条覆盖规则。',
    }

    /** English copy. */
    const en = {
      nav: 'Model guard',
      title: 'Directory model guard',
      intro: 'Choose which models may be used in each folder. The deepest matching rule applies to its folder and every subfolder; a folder without a rule is unrestricted.',
      addRule: 'Add directory rule',
      addTitle: 'New directory rule',
      editTitle: 'Edit directory rule',
      directory: 'Directory',
      directoryHint: 'Absolute path. Forward or back slashes are accepted and stored normalized.',
      directoryPlaceholder: '/home/me/project',
      useCurrent: 'Use current workspace',
      noCurrent: 'No workspace directory is available',
      allowedModels: 'Allowed models',
      modelsHint: 'Select one or more. An empty list blocks every model in this folder.',
      loadingModels: 'Loading model catalog…',
      catalogError: 'Could not load the model catalog: {message}. You can still add model IDs manually.',
      noCatalogModels: 'This deployment reports no models. Add model IDs manually.',
      manualPlaceholder: 'provider/model or model',
      add: 'Add',
      save: 'Save rule',
      cancel: 'Cancel',
      edit: 'Edit',
      remove: 'Remove',
      noRules: 'No directory rules yet. Every folder is unrestricted.',
      modelCount: '{count} models',
      noneAllowed: 'No model allowed — sending is blocked in this folder.',
      selectedModels: 'Selected models',
      saved: 'Rule saved.',
      removed: 'Rule removed.',
      errorDirectory: 'Enter a folder path.',
      errorAbsolute: 'Enter an absolute folder path, such as /home/me/project or C:/work/project.',
      errorDuplicate: 'A rule for this directory already exists. Edit that rule instead.',
      errorWrite: 'Could not save the rules: {message}',
      loadingRules: 'Loading rules…',
      unavailable: 'The Host did not expose this plugin\'s configuration, so rules cannot be read or saved.',
      readOnly: 'This deployment stores settings read-only. Rules cannot be edited here.',
      saving: 'Saving…',
      badge: 'Model restricted',
      blockedModel: 'Model {model} is not allowed in {directory}. Pick another model or update Settings > Model guard.',
      blockedEmpty: 'No model is allowed in {directory}. Add one in Settings > Model guard.',
      menuSetRules: 'Set model whitelist',
      menuEditRules: 'Edit model whitelist',
      dialogTitle: 'Directory model whitelist',
      dialogDescription: 'Set the allowed models for {name}. The rule applies to this directory and every subfolder.',
      dialogDelete: 'Delete rule',
      dialogClose: 'Close',
      dialogInherited: 'This folder inherits the rule from {directory}. Saving creates an override for this folder.',
    }

    /** Styles shared by the Settings page. */
    const PAGE_CSS = `
      .dsh-mg {
        display: flex;
        flex-direction: column;
        gap: 16px;
        width: 100%;
        max-width: 840px;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
      }
      .dsh-mg h2, .dsh-mg h3 { margin: 0; color: var(--dsw-alias-label-primary); }
      .dsh-mg h2 { font-size: 20px; line-height: 28px; font-weight: 600; }
      .dsh-mg h3 { font-size: 15px; line-height: 22px; font-weight: 600; }
      .dsh-mg-intro {
        margin: 8px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 14px;
        line-height: 22px;
      }
      .dsh-mg-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .dsh-mg-list { display: flex; flex-direction: column; gap: 10px; }
      .dsh-mg-card {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 14px 16px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-lg);
        background: var(--dsw-alias-bg-module-platform, transparent);
      }
      .dsh-mg-editor { gap: 14px; }
      .dsh-mg-card-head {
        display: flex;
        gap: 10px;
        align-items: center;
        justify-content: space-between;
        min-width: 0;
      }
      .dsh-mg-path {
        min-width: 0;
        overflow: hidden;
        color: var(--dsw-alias-label-primary);
        font-size: 12px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-mg-count { flex: none; color: var(--dsw-alias-label-caption); font-size: 11px; white-space: nowrap; }
      .dsh-mg-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .dsh-mg-label-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }
      .dsh-mg-label { color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 600; }
      .dsh-mg-hint { margin: 0; color: var(--dsw-alias-label-caption); font-size: 11px; line-height: 17px; }
      .dsh-mg-row { display: flex; gap: 8px; align-items: flex-end; min-width: 0; }
      .dsh-mg-row > .dsh-mg-input { flex: 1; min-width: 0; }
      .dsh-mg-input {
        box-sizing: border-box;
        width: 100%;
        height: 34px;
        padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-sm);
        background: var(--dsw-specific-input-major, transparent);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
      }
      .dsh-mg-input::placeholder { color: var(--dsw-alias-label-quaternary); }
      .dsh-mg-input:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 1px;
      }
      .dsh-mg-btn {
        box-sizing: border-box;
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
        cursor: pointer;
      }
      .dsh-mg-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-mg-btn:disabled { opacity: 0.45; cursor: default; }
      .dsh-mg-btn.primary {
        border-color: transparent;
        background: var(--dsw-alias-button-primary-fill);
        color: var(--dsw-alias-label-on-color);
      }
      .dsh-mg-btn.primary:hover:not(:disabled) {
        background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-button-primary-fill));
      }
      .dsh-mg-btn.danger { color: var(--dsw-alias-state-error-primary); }
      .dsh-mg-actions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
      .dsh-mg-models {
        box-sizing: border-box;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 1px 14px;
        max-height: 270px;
        padding: 8px;
        overflow: auto;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-sm);
      }
      .dsh-mg-provider {
        grid-column: 1 / -1;
        margin: 8px 0 2px;
        color: var(--dsw-alias-label-caption);
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .dsh-mg-model {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        padding: 3px 4px;
        border-radius: var(--dsw-radius-xs, 4px);
        cursor: pointer;
      }
      .dsh-mg-model:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-mg-model input { flex: none; margin: 0; accent-color: var(--dsw-alias-state-business-primary); }
      .dsh-mg-model-name {
        min-width: 0;
        overflow: hidden;
        font-size: 12px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-mg-model code {
        max-width: 48%;
        margin-left: auto;
        overflow: hidden;
        color: var(--dsw-alias-label-caption);
        font-size: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-mg-chips { display: flex; flex-wrap: wrap; gap: 6px; min-width: 0; }
      .dsh-mg-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        max-width: 100%;
        padding: 2px 7px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--dsw-alias-fill-tsp-secondary);
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        line-height: 18px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-mg-chip button {
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        line-height: 1;
        cursor: pointer;
      }
      .dsh-mg-empty {
        padding: 18px;
        border: 1px dashed var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-lg);
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 20px;
      }
      .dsh-mg-notice {
        padding: 8px 10px;
        border-radius: var(--dsw-radius-sm);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
      }
      .dsh-mg-notice[data-tone="error"] {
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
        color: var(--dsw-alias-state-error-primary);
      }
      .dsh-mg-notice[data-tone="ok"] {
        background: var(--dsw-alias-fill-tsp-secondary);
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-mg-warn { color: var(--dsw-alias-state-error-primary); font-size: 11px; line-height: 17px; }
      .dsh-mg-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        box-sizing: border-box;
        display: grid;
        place-items: center;
        padding: 24px;
        background: color-mix(in srgb, #000000 42%, transparent);
      }
      .dsh-mg-dialog {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        width: min(720px, 100%);
        max-height: min(760px, calc(100vh - 48px));
        padding: 20px;
        overflow: auto;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-lg);
        background: var(--dsw-alias-bg-module-platform, var(--dsw-specific-input-major));
        box-shadow: var(--dsw-elevation-soft);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
      }
      .dsh-mg-dialog-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
      }
      .dsh-mg-dialog h2 { margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; }
      .dsh-mg-dialog .dsh-mg-intro { margin-top: 6px; font-size: 13px; line-height: 20px; }
      .dsh-mg-dialog-path {
        display: block;
        padding: 6px 8px;
        border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-fill-tsp-secondary);
        overflow-wrap: anywhere;
        white-space: normal;
      }
      .dsh-mg-icon-btn {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: 0;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
      }
      .dsh-mg-icon-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
    `

    /** Styles for the composer badge and the guarded send button. */
    const GUARD_CSS = `
      .dsh-mg-badge {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 7px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent);
        border-radius: 999px;
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
        color: var(--dsw-alias-state-error-primary);
        font-family: inherit;
        font-size: 11px;
        line-height: 16px;
        white-space: nowrap;
      }
      .dsh-mg-badge svg { flex: none; }
      @media (max-width: 640px) {
        .dsh-mg-badge-text { display: none; }
        .dsh-mg-badge { width: 24px; padding: 0; justify-content: center; }
      }
      /* The slot renderer wraps the model seat in a stable data-slot anchor. */
      [data-composer-card][data-dsh-model-guard="blocked"] [data-slot="conversation.input.model"] button {
        background: var(--dsw-alias-state-error-primary, #d92d20) !important;
        color: var(--dsw-alias-label-on-color, #ffffff) !important;
        cursor: not-allowed !important;
      }
      /* The primary action stays uncolored while a turn is running (it is Stop);
         only the idle send button carries the send-specific marker. */
      [data-composer-card][data-dsh-model-guard-send="blocked"] > div:last-child > div:last-child > button:last-child {
        background: var(--dsw-alias-state-error-primary, #d92d20) !important;
        color: var(--dsw-alias-label-on-color, #ffffff) !important;
        opacity: 1 !important;
        cursor: not-allowed !important;
      }
    `

    /**
     * Normalize a directory path for storage and comparison.
     * @param {unknown} input - user input.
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
     * Whether a directory path is absolute enough for a rule.
     * @param {string} directory - normalized path.
     * @returns {boolean} whether it is absolute.
     */
    function isAbsoluteDirectory(directory) {
      return directory.startsWith('/') || /^[A-Za-z]:\//u.test(directory)
    }

    /**
     * Compare two directories under the same platform-like casing rules.
     * @param {string} left - first normalized path.
     * @param {string} right - second normalized path.
     * @returns {boolean} whether they name the same directory.
     */
    function sameDirectory(left, right) {
      const a = normalizeDirectory(left)
      const b = normalizeDirectory(right)
      if (/^[A-Za-z]:\//u.test(a) || /^[A-Za-z]:\//u.test(b)) return a.toLowerCase() === b.toLowerCase()
      return a === b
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
     * Normalize a list of rule records.
     * @param {unknown} source - parsed storage or editor array.
     * @returns {Array<{ directory: string, models: string[] }>} normalized rules.
     */
    function normalizeRuleList(source) {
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
     * Pick the deepest matching rule.
     * @param {Array<{ directory: string, models: string[] }>} rules - normalized rules.
     * @param {string} cwd - current working directory.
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
     * Whether a selection is allowed by one rule.
     * @param {{ models: string[] }} rule - matching rule.
     * @param {{ provider: string, model: string }} selection - current model selection.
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
     * Read rules from a config form value.
     * @param {unknown} value - form value such as `{ rules: [...] }`.
     * @returns {Array<{ directory: string, models: string[] }>} normalized rules.
     */
    function rulesOf(value) {
      const source = value !== null && typeof value === 'object' ? value.rules : undefined
      return normalizeRuleList(source)
    }

    /**
     * Create a small observable store for transient UI values.
     * @param {unknown} initial - initial value.
     * @returns {{
     *   getSnapshot: () => unknown,
     *   subscribe: (listener: () => void) => () => void,
     *   set: (next: unknown) => void,
     * }} value store.
     */
    function createValueStore(initial) {
      const listeners = new Set()
      let snapshot = initial
      return {
        getSnapshot: () => snapshot,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set: (next) => {
          if (Object.is(next, snapshot)) return
          snapshot = next
          for (const listener of listeners) listener()
        },
      }
    }

    /**
     * Subscribe a component to an observable store.
     * @param {{ getSnapshot: () => unknown, subscribe: (listener: () => void) => () => void }} store - store.
     * @returns {unknown} current snapshot.
     */
    function useStoreSnapshot(store) {
      return React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
    }

    /**
     * Subscribe to a Host config form and parse its rules.
     * @param {{ getSnapshot: () => { value?: unknown }, subscribe: Function }} form - config form.
     * @returns {{ snapshot: object, rules: Array<{ directory: string, models: string[] }> }} form state.
     */
    function useRules(form) {
      const subscribe = React.useCallback((listener) => form.subscribe(listener), [form])
      const getSnapshot = React.useCallback(() => form.getSnapshot(), [form])
      const snapshot = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
      const rules = React.useMemo(() => rulesOf(snapshot.value), [snapshot.value])
      return { snapshot, rules }
    }

    /**
     * Load the Host model catalog for an editor.
     * @param {{ session?: { modelCatalog?: () => Promise<object> } } | undefined} remote - client remote service.
     * @returns {{ status: string, catalog?: object, message?: string }} catalog state.
     */
    function useModelCatalog(remote) {
      const [catalog, setCatalog] = React.useState({ status: 'loading' })
      React.useEffect(() => {
        let live = true
        const sessionRemote = remote === undefined ? undefined : remote.session
        if (sessionRemote === undefined || typeof sessionRemote.modelCatalog !== 'function') {
          setCatalog({ status: 'error', message: 'remote.session.modelCatalog is unavailable' })
          return () => { live = false }
        }
        sessionRemote.modelCatalog().then((result) => {
          if (!live) return
          if (result !== undefined && result.ok) setCatalog({ status: 'ready', catalog: result.value })
          else setCatalog({ status: 'error', message: result?.error?.message ?? 'unknown error' })
        }).catch((cause) => {
          if (live) setCatalog({ status: 'error', message: cause instanceof Error ? cause.message : String(cause) })
        })
        return () => { live = false }
      }, [])
      return catalog
    }

    /**
     * Resolve a catalog model key to its display name.
     * @param {{ status: string, catalog?: object }} catalog - catalog state.
     * @param {string} key - `provider/model`.
     * @returns {string} display name, or the key.
     */
    function modelLabel(catalog, key) {
      if (catalog.status !== 'ready') return key
      for (const group of catalog.catalog?.groups ?? []) {
        for (const model of group.models) {
          if (`${group.id}/${model.id}` === key) return model.name
        }
      }
      return key
    }

    /**
     * Checkbox list over the Host model catalog.
     * @param {{ t: Function, catalog: object, selected: string[], disabled?: boolean, onToggle: (key: string) => void }} props - picker props.
     * @returns {import('react').ReactElement} picker content.
     */
    function ModelPicker({ t, catalog, selected, disabled = false, onToggle }) {
      if (catalog.status === 'loading') return h('p', { className: 'dsh-mg-hint' }, t('loadingModels'))
      if (catalog.status !== 'ready') {
        return h('div', { className: 'dsh-mg-notice', 'data-tone': 'error' },
          t('catalogError', { message: catalog.message ?? '' }))
      }
      const groups = catalog.catalog?.groups ?? []
      if (groups.length === 0) return h('p', { className: 'dsh-mg-hint' }, t('noCatalogModels'))
      const rows = []
      for (const group of groups) {
        rows.push(h('div', { className: 'dsh-mg-provider', key: `provider:${group.id}` }, group.name))
        for (const model of group.models) {
          const key = `${group.id}/${model.id}`
          rows.push(h('label', { className: 'dsh-mg-model', key },
            h('input', {
              type: 'checkbox',
              checked: selected.includes(key),
              disabled,
              onChange: () => { onToggle(key) },
            }),
            h('span', { className: 'dsh-mg-model-name', title: model.description ?? key }, model.name),
            h('code', { title: key }, key)))
        }
      }
      return h('div', { className: 'dsh-mg-models' }, rows)
    }

    /**
     * Workspace context-menu glyph: a shield with a check.
     * @returns {import('react').ReactElement} 14px icon.
     */
    function WorkspaceMenuIcon() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 14,
        height: 14,
        'aria-hidden': true,
      },
      h('path', {
        d: 'M8 1.6 3.4 3.3v4.2c0 3.1 1.9 5.2 4.6 6.7 2.7-1.5 4.6-3.6 4.6-6.7V3.3L8 1.6Z',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.3,
      }),
      h('path', {
        d: 'M6 7.9 7.4 9.3 10.1 6.5',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.3,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }))
    }

    /**
     * Resolve the first visible workspace directory for the Settings page.
     * @param {Function} useSessions - standard global Session selector hook.
     * @returns {string} a workspace path, or an empty string.
     */
    function useCurrentWorkspace(useSessions) {
      return useSessions((state) => {
        const rows = Object.values(state.byId)
        const active = rows.find((row) => {
          return (row.retainedBy?.mainView ?? 0) > 0
            && typeof row.cwd === 'string'
            && row.cwd !== ''
        })
        if (active !== undefined) return active.cwd
        const any = rows.find((row) => typeof row.cwd === 'string' && row.cwd !== '')
        return any === undefined ? '' : any.cwd
      })
    }

    /**
     * Install the composer guard and the Settings page.
     * @param {import('@deepseek-ai/cordis').Context} ctx - Client root context.
     */
    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'model-guard: dictionaries')

      const form = ctx.configForms.get(ENTRY_ID)
      const workspaceRequest = createValueStore(null)
      const defaultModel = createValueStore(null)
      const boundT = ctx.locale.bind(NS)

      // A Session with no recorded selection still uses the profile default.
      // Resolve that default once so the guard mirrors the Host's effective
      // model before the Session writes its first selection.
      let defaultModelRequest
      let defaultModelFetchedAt = 0
      const ensureDefaultModel = (maxAgeMs = 0) => {
        if (defaultModelRequest !== undefined && Date.now() - defaultModelFetchedAt < maxAgeMs) {
          return defaultModelRequest
        }
        defaultModelFetchedAt = Date.now()
        const sessionRemote = ctx.remote === undefined ? undefined : ctx.remote.session
        defaultModelRequest = Promise.resolve(
          sessionRemote === undefined || typeof sessionRemote.modelCatalog !== 'function'
            ? undefined
            : sessionRemote.modelCatalog(),
        ).then((result) => {
          if (result !== undefined && result.ok && result.value !== undefined) {
            defaultModel.set(result.value.default ?? null)
          }
          return undefined
        }).catch(() => undefined)
        return defaultModelRequest
      }
      void ensureDefaultModel(Number.POSITIVE_INFINITY)

      /**
       * Composer seat: reads the current Session's folder and model, raises or
       * clears the composer block, and marks the card for the red send style.
       * @param {Record<string, unknown>} props - Session-scoped slot props.
       * @returns {import('react').ReactElement} hidden anchor plus an optional badge.
       */
      function GuardSeat(props) {
        const t = typeof props.t === 'function' ? props.t : (key) => key
        const sessionId = props.sessionId
        const { rules } = useRules(form)
        const cwd = props.useSessions((state) => state.byId[sessionId]?.cwd ?? '')
        const recorded = props.useProjection(
          'modelSelection',
          (value) => value?.next ?? value?.lastUsed ?? null,
        )
        const defaultSelection = useStoreSnapshot(defaultModel)
        const selection = recorded ?? defaultSelection
        const running = props.useSession((state) => state.running) ?? false
        React.useEffect(() => { void ensureDefaultModel(5000) }, [sessionId])
        const rule = findRule(rules, cwd)
        const known = selection !== null && selection !== undefined
        const blocked = rule !== undefined && known && !isAllowed(rule, selection)
        const key = known ? `${selection.provider}/${selection.model}` : ''
        const reason = blocked
          ? rule.models.length === 0
            ? t('blockedEmpty', { directory: rule.directory })
            : t('blockedModel', { directory: rule.directory, model: key })
          : null
        const anchorRef = React.useRef(null)

        React.useEffect(() => {
          if (sessionId === undefined || !blocked || reason === null) return undefined
          const blocks = ctx.conversation?.blocks
          if (blocks === undefined) return undefined
          blocks.set(sessionId, { reason })
          return () => {
            const current = blocks.storeFor(sessionId).getSnapshot()
            if (current !== undefined && current.reason === reason) blocks.set(sessionId, undefined)
          }
        }, [blocked, reason, sessionId])

        React.useEffect(() => {
          const anchor = anchorRef.current
          const card = anchor === null ? null : anchor.closest('[data-composer-card]')
          if (card === null) return undefined
          if (blocked) card.setAttribute('data-dsh-model-guard', 'blocked')
          else card.removeAttribute('data-dsh-model-guard')
          if (blocked && !running) card.setAttribute('data-dsh-model-guard-send', 'blocked')
          else card.removeAttribute('data-dsh-model-guard-send')
          return () => {
            card.removeAttribute('data-dsh-model-guard')
            card.removeAttribute('data-dsh-model-guard-send')
          }
        }, [blocked, running, sessionId])

        return h(React.Fragment, null,
          h('style', null, GUARD_CSS),
          h('span', { ref: anchorRef, hidden: true, 'data-dsh-model-guard-anchor': '' }),
          blocked
            ? h('span', {
              className: 'dsh-mg-badge',
              title: reason,
              'aria-label': reason,
            },
            h('svg', {
              viewBox: '0 0 16 16',
              width: 12,
              height: 12,
              'aria-hidden': true,
            },
            h('path', {
              d: 'M8 1.5 3.5 3.2v4.2c0 3.1 1.8 5.2 4.5 6.6 2.7-1.4 4.5-3.5 4.5-6.6V3.2L8 1.5Z',
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.4,
            }),
            h('path', {
              d: 'M6.2 7.8 7.6 9.2 10.2 6.5',
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            })),
            h('span', { className: 'dsh-mg-badge-text' }, t('badge')))
            : null,
        )
      }

      /**
       * Settings section: edit the Host-backed directory rules.
       * @param {Record<string, unknown>} props - root settings section props.
       * @returns {import('react').ReactElement} section content.
       */
      function SettingsPage(props) {
        const t = typeof props.t === 'function' ? props.t : (key) => key
        const { snapshot, rules } = useRules(form)
        const currentCwd = useCurrentWorkspace(props.useSessions)
        const catalog = useModelCatalog(ctx.remote)
        const [editor, setEditor] = React.useState(null)
        const [manual, setManual] = React.useState('')
        const [error, setError] = React.useState(null)
        const [notice, setNotice] = React.useState(null)
        const [saving, setSaving] = React.useState(false)
        const writable = snapshot.status === 'ready' && snapshot.writable

        const openAdd = () => {
          setEditor({ index: -1, directory: currentCwd, models: [] })
          setManual('')
          setError(null)
          setNotice(null)
        }

        const openEdit = (index) => {
          const rule = rules[index]
          if (rule === undefined) return
          setEditor({ index, directory: rule.directory, models: [...rule.models] })
          setManual('')
          setError(null)
          setNotice(null)
        }

        const patchEditor = (patch) => {
          setEditor((current) => current === null ? current : { ...current, ...patch })
        }

        const toggleModel = (key) => {
          setEditor((current) => {
            if (current === null) return current
            const selected = current.models.includes(key)
            return {
              ...current,
              models: selected
                ? current.models.filter((model) => model !== key)
                : [...current.models, key],
            }
          })
        }

        const addManual = () => {
          const entries = manual.split(/[\s,]+/u).map((entry) => entry.trim()).filter(Boolean)
          if (entries.length === 0) return
          setEditor((current) => current === null
            ? current
            : { ...current, models: [...new Set([...current.models, ...entries])] })
          setManual('')
        }

        const writeRules = async (next) => {
          if (!writable) {
            setError(t(snapshot.status === 'unavailable' ? 'unavailable' : 'readOnly'))
            return false
          }
          setSaving(true)
          setError(null)
          setNotice(null)
          try {
            const accepted = await form.set('rules', next)
            if (!accepted) setError(t('errorSave'))
            return accepted
          } catch (cause) {
            setError(t('errorWrite', { message: cause instanceof Error ? cause.message : String(cause) }))
            return false
          } finally {
            setSaving(false)
          }
        }

        const saveEditor = async () => {
          if (editor === null || saving) return
          const directory = normalizeDirectory(editor.directory)
          if (directory === '') {
            setError(t('errorDirectory'))
            return
          }
          if (!isAbsoluteDirectory(directory)) {
            setError(t('errorAbsolute'))
            return
          }
          const duplicate = rules.some((rule, index) => index !== editor.index && sameDirectory(rule.directory, directory))
          if (duplicate) {
            setError(t('errorDuplicate'))
            return
          }
          const next = rules.map((rule) => ({ directory: rule.directory, models: [...rule.models] }))
          const rule = {
            directory,
            models: [...new Set(editor.models.map((entry) => entry.trim()).filter(Boolean))],
          }
          if (editor.index >= 0 && editor.index < next.length) next[editor.index] = rule
          else next.push(rule)
          const accepted = await writeRules(next)
          if (accepted) {
            setEditor(null)
            setNotice(t('saved'))
          }
        }

        const removeRule = async (index) => {
          const accepted = await writeRules(rules.filter((_rule, position) => position !== index))
          if (accepted) {
            setEditor(null)
            setNotice(t('removed'))
          }
        }

        const labelOf = (key) => modelLabel(catalog, key)

        const editorCard = () => {
          if (editor === null) return null
          const selectedChips = editor.models.map((key) => h('span', { className: 'dsh-mg-chip', key, title: key },
            labelOf(key),
            h('button', {
              type: 'button',
              'aria-label': `${t('remove')} ${key}`,
              onClick: () => { toggleModel(key) },
            }, '×')))
          return h('section', { className: 'dsh-mg-card dsh-mg-editor' },
            h('h3', null, editor.index >= 0 ? t('editTitle') : t('addTitle')),
            h('div', { className: 'dsh-mg-field' },
              h('label', { className: 'dsh-mg-label' }, t('directory')),
              h('div', { className: 'dsh-mg-row' },
                h('input', {
                  className: 'dsh-mg-input',
                  value: editor.directory,
                  placeholder: t('directoryPlaceholder'),
                  spellCheck: false,
                  disabled: saving,
                  onChange: (event) => { patchEditor({ directory: event.target.value }) },
                }),
                h('button', {
                  type: 'button',
                  className: 'dsh-mg-btn',
                  disabled: saving || currentCwd === '',
                  title: currentCwd === '' ? t('noCurrent') : currentCwd,
                  onClick: () => { patchEditor({ directory: currentCwd }) },
                }, t('useCurrent'))),
              h('p', { className: 'dsh-mg-hint' }, t('directoryHint'))),
            h('div', { className: 'dsh-mg-field' },
              h('div', { className: 'dsh-mg-label-row' },
                h('span', { className: 'dsh-mg-label' }, t('allowedModels')),
                h('span', { className: 'dsh-mg-hint' }, t('modelsHint')))),
            h(ModelPicker, { t, catalog, selected: editor.models, disabled: saving || !writable, onToggle: toggleModel }),
            h('div', { className: 'dsh-mg-field' },
              h('span', { className: 'dsh-mg-label' }, t('selectedModels')),
              editor.models.length === 0
                ? h('span', { className: 'dsh-mg-warn' }, t('noneAllowed'))
                : h('div', { className: 'dsh-mg-chips' }, selectedChips)),
            h('div', { className: 'dsh-mg-row' },
              h('input', {
                className: 'dsh-mg-input',
                value: manual,
                placeholder: t('manualPlaceholder'),
                spellCheck: false,
                disabled: saving,
                onChange: (event) => { setManual(event.target.value) },
                onKeyDown: (event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    addManual()
                  }
                },
              }),
              h('button', {
                type: 'button',
                className: 'dsh-mg-btn',
                disabled: saving || manual.trim() === '',
                onClick: addManual,
              }, t('add'))),
            h('div', { className: 'dsh-mg-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-mg-btn',
                disabled: saving,
                onClick: () => { setEditor(null); setError(null) },
              }, t('cancel')),
              h('button', {
                type: 'button',
                className: 'dsh-mg-btn primary',
                disabled: saving || !writable,
                onClick: () => { void saveEditor() },
              }, saving ? t('saving') : t('save'))))
        }

        const ruleCard = (rule, index) => {
          const chips = rule.models.slice(0, 6).map((key) => h('span', { className: 'dsh-mg-chip', key, title: key }, labelOf(key)))
          if (rule.models.length > 6) {
            chips.push(h('span', { className: 'dsh-mg-chip', key: 'more' }, `+${rule.models.length - 6}`))
          }
          return h('article', { className: 'dsh-mg-card', key: `${rule.directory}:${index}` },
            h('div', { className: 'dsh-mg-card-head' },
              h('code', { className: 'dsh-mg-path', title: rule.directory }, rule.directory),
              h('span', { className: 'dsh-mg-count' }, t('modelCount', { count: rule.models.length }))),
            rule.models.length === 0
              ? h('span', { className: 'dsh-mg-warn' }, t('noneAllowed'))
              : h('div', { className: 'dsh-mg-chips' }, chips),
            h('div', { className: 'dsh-mg-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-mg-btn',
                disabled: saving || !writable,
                onClick: () => { openEdit(index) },
              }, t('edit')),
              h('button', {
                type: 'button',
                className: 'dsh-mg-btn danger',
                disabled: saving || !writable,
                onClick: () => { void removeRule(index) },
              }, t('remove'))))
        }

        const header = h('header', null,
          h('h2', null, t('title')),
          h('p', { className: 'dsh-mg-intro' }, t('intro')))

        if (snapshot.status === 'loading') {
          return h('section', { className: 'dsh-mg' },
            h('style', null, PAGE_CSS),
            header,
            h('p', { className: 'dsh-mg-hint' }, t('loadingRules')))
        }
        if (snapshot.status === 'unavailable') {
          return h('section', { className: 'dsh-mg' },
            h('style', null, PAGE_CSS),
            header,
            h('div', { className: 'dsh-mg-notice', 'data-tone': 'error' }, t('unavailable')))
        }

        return h('section', { className: 'dsh-mg' },
          h('style', null, PAGE_CSS),
          header,
          writable
            ? null
            : h('div', { className: 'dsh-mg-notice', 'data-tone': 'error' }, t('readOnly')),
          error === null ? null : h('div', { className: 'dsh-mg-notice', 'data-tone': 'error', role: 'alert' }, error),
          notice === null ? null : h('div', { className: 'dsh-mg-notice', 'data-tone': 'ok', role: 'status' }, notice),
          h('div', { className: 'dsh-mg-toolbar' },
            h('button', {
              type: 'button',
              className: 'dsh-mg-btn primary',
              disabled: saving || !writable,
              onClick: openAdd,
            }, t('addRule'))),
          editorCard(),
          rules.length === 0
            ? h('div', { className: 'dsh-mg-empty' }, t('noRules'))
            : h('div', { className: 'dsh-mg-list' }, rules.map(ruleCard)))
      }

      /**
       * Quick rule editor opened from one Workspace header menu. The directory
       * is fixed to the clicked Workspace; the Settings page remains the place
       * for arbitrary paths.
       * @param {{ target: { path: string, displayTitle: string }, onClose: () => void, t: Function }} props - dialog props.
       * @returns {import('react').ReactElement} dialog.
       */
      function WorkspaceRuleDialog({ target, onClose, t }) {
        const { snapshot, rules } = useRules(form)
        const catalog = useModelCatalog(ctx.remote)
        const existing = rules.find((rule) => sameDirectory(rule.directory, target.path))
        const effective = findRule(rules, target.path)
        const writable = snapshot.status === 'ready' && snapshot.writable
        const [models, setModels] = React.useState(null)
        const [manual, setManual] = React.useState('')
        const [error, setError] = React.useState(null)
        const [saving, setSaving] = React.useState(false)
        const dialogRef = React.useRef(null)
        const closeRef = React.useRef(null)
        const titleId = 'dsh-mg-dialog-title'

        React.useEffect(() => {
          if (models !== null || snapshot.status !== 'ready') return
          if (existing !== undefined) setModels([...existing.models])
          else if (effective !== undefined) setModels([...effective.models])
          else setModels([])
        }, [models, snapshot.status, existing, effective])

        React.useEffect(() => {
          const doc = globalThis.document
          if (doc === undefined) return undefined
          const previous = doc.activeElement
          const previousOverflow = doc.body.style.overflow
          doc.body.style.overflow = 'hidden'
          const onKeyDown = (event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              onClose()
              return
            }
            if (event.key !== 'Tab' || dialogRef.current === null) return
            const focusable = [...dialogRef.current.querySelectorAll('button, input, [href], [tabindex]:not([tabindex="-1"])')]
              .filter((element) => !element.disabled)
            if (focusable.length === 0) return
            const first = focusable[0]
            const last = focusable[focusable.length - 1]
            if (event.shiftKey && doc.activeElement === first) {
              event.preventDefault()
              last.focus()
            } else if (!event.shiftKey && doc.activeElement === last) {
              event.preventDefault()
              first.focus()
            }
          }
          doc.addEventListener('keydown', onKeyDown)
          const timer = globalThis.setTimeout(() => { closeRef.current?.focus() }, 0)
          return () => {
            globalThis.clearTimeout(timer)
            doc.removeEventListener('keydown', onKeyDown)
            doc.body.style.overflow = previousOverflow
            if (previous !== null && previous !== undefined && typeof previous.focus === 'function') previous.focus()
          }
        }, [])

        const toggle = (key) => {
          setModels((current) => {
            const selected = current ?? []
            return selected.includes(key)
              ? selected.filter((model) => model !== key)
              : [...selected, key]
          })
        }

        const addManual = () => {
          const entries = manual.split(/[\s,]+/u).map((entry) => entry.trim()).filter(Boolean)
          if (entries.length === 0) return
          setModels((current) => [...new Set([...(current ?? []), ...entries])])
          setManual('')
        }

        const save = async () => {
          if (saving) return
          if (!writable) {
            setError(t(snapshot.status === 'unavailable' ? 'unavailable' : 'readOnly'))
            return
          }
          const directory = normalizeDirectory(target.path)
          if (!isAbsoluteDirectory(directory)) {
            setError(t('errorAbsolute'))
            return
          }
          const next = rules.filter((rule) => !sameDirectory(rule.directory, directory))
          next.push({
            directory,
            models: [...new Set((models ?? []).map((entry) => entry.trim()).filter(Boolean))],
          })
          setSaving(true)
          setError(null)
          try {
            const accepted = await form.set('rules', next)
            if (accepted) onClose()
            else setError(t('errorSave'))
          } catch (cause) {
            setError(t('errorWrite', { message: cause instanceof Error ? cause.message : String(cause) }))
          } finally {
            setSaving(false)
          }
        }

        const remove = async () => {
          if (saving) return
          if (!writable) {
            setError(t(snapshot.status === 'unavailable' ? 'unavailable' : 'readOnly'))
            return
          }
          const directory = normalizeDirectory(target.path)
          setSaving(true)
          setError(null)
          try {
            const accepted = await form.set('rules', rules.filter((rule) => !sameDirectory(rule.directory, directory)))
            if (accepted) onClose()
            else setError(t('errorSave'))
          } catch (cause) {
            setError(t('errorWrite', { message: cause instanceof Error ? cause.message : String(cause) }))
          } finally {
            setSaving(false)
          }
        }

        const selectedChips = (models ?? []).map((key) => h('span', { className: 'dsh-mg-chip', key, title: key },
          modelLabel(catalog, key),
          h('button', {
            type: 'button',
            'aria-label': `${t('remove')} ${key}`,
            onClick: () => { toggle(key) },
          }, '×')))

        return h(React.Fragment, null,
          h('style', null, PAGE_CSS),
          h('div', {
            className: 'dsh-mg-backdrop',
            onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() },
          },
          h('div', {
            className: 'dsh-mg-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': titleId,
            ref: dialogRef,
            onMouseDown: (event) => { event.stopPropagation() },
          },
          h('div', { className: 'dsh-mg-dialog-head' },
            h('div', null,
              h('h2', { id: titleId }, t('dialogTitle')),
              h('p', { className: 'dsh-mg-intro' }, t('dialogDescription', { name: target.displayTitle || target.path }))),
            h('button', {
              ref: closeRef,
              type: 'button',
              className: 'dsh-mg-icon-btn',
              'aria-label': t('dialogClose'),
              onClick: onClose,
            }, '×')),
          error === null ? null : h('div', { className: 'dsh-mg-notice', 'data-tone': 'error', role: 'alert' }, error),
          snapshot.status === 'loading'
            ? h('div', { className: 'dsh-mg-hint' }, t('loadingRules'))
            : writable
              ? null
              : h('div', { className: 'dsh-mg-notice', 'data-tone': 'error' },
                t(snapshot.status === 'unavailable' ? 'unavailable' : 'readOnly')),
          h('div', { className: 'dsh-mg-field' },
            h('span', { className: 'dsh-mg-label' }, t('directory')),
            h('code', { className: 'dsh-mg-path dsh-mg-dialog-path', title: target.path }, target.path),
            existing === undefined && effective !== undefined
              ? h('p', { className: 'dsh-mg-hint' }, t('dialogInherited', { directory: effective.directory }))
              : null),
          h('div', { className: 'dsh-mg-field' },
            h('div', { className: 'dsh-mg-label-row' },
              h('span', { className: 'dsh-mg-label' }, t('allowedModels')),
              h('span', { className: 'dsh-mg-hint' }, t('modelsHint')))),
          h(ModelPicker, { t, catalog, selected: models ?? [], disabled: saving || !writable, onToggle: toggle }),
          h('div', { className: 'dsh-mg-field' },
            h('span', { className: 'dsh-mg-label' }, t('selectedModels')),
            (models ?? []).length === 0
              ? h('span', { className: 'dsh-mg-warn' }, t('noneAllowed'))
              : h('div', { className: 'dsh-mg-chips' }, selectedChips)),
          h('div', { className: 'dsh-mg-row' },
            h('input', {
              className: 'dsh-mg-input',
              value: manual,
              placeholder: t('manualPlaceholder'),
              spellCheck: false,
              disabled: saving || !writable,
              onChange: (event) => { setManual(event.target.value) },
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addManual()
                }
              },
            }),
            h('button', {
              type: 'button',
              className: 'dsh-mg-btn',
              disabled: saving || !writable || manual.trim() === '',
              onClick: addManual,
            }, t('add'))),
          h('div', { className: 'dsh-mg-actions' },
            existing === undefined
              ? null
              : h('button', {
                type: 'button',
                className: 'dsh-mg-btn danger',
                disabled: saving || !writable,
                onClick: () => { void remove() },
              }, t('dialogDelete')),
            h('button', {
              type: 'button',
              className: 'dsh-mg-btn',
              disabled: saving,
              onClick: onClose,
            }, t('cancel')),
            h('button', {
              type: 'button',
              className: 'dsh-mg-btn primary',
              disabled: saving || !writable,
              onClick: () => { void save() },
            }, saving ? t('saving') : t('save'))))))
      }

      /**
       * Host of the Workspace dialog; renders only while a menu action asked
       * for one.
       * @param {{ t: Function }} props - overlay props.
       * @returns {import('react').ReactElement | null} dialog or nothing.
       */
      function WorkspaceRuleHost(props) {
        const t = typeof props.t === 'function' ? props.t : (key) => key
        const target = useStoreSnapshot(workspaceRequest)
        if (target === null) return null
        return h(WorkspaceRuleDialog, {
          key: target.path,
          target,
          t,
          onClose: () => { workspaceRequest.set(null) },
        })
      }

      ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
        name: 'conversation.input.right',
        id: 'model-guard',
        locale: NS,
      }, GuardSeat))

      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'model-guard',
        order: 55,
        label: () => boundT('nav'),
        locale: NS,
      }, SettingsPage))

      ctx.inject(['contextMenus'], (scope) => {
        scope.effect(() => scope.contextMenus.register({
          id: 'dsh-model-guard.workspace-rules',
          target: 'workspace',
          order: 200,
          observe: () => [form],
          resolve: ({ path, displayTitle }) => {
            if (typeof path !== 'string' || path === '') return []
            const hasRule = rulesOf(form.getSnapshot().value).some((rule) => sameDirectory(rule.directory, path))
            return [{
              id: 'set-rules',
              label: boundT(hasRule ? 'menuEditRules' : 'menuSetRules'),
              icon: { key: 'workspace.model-guard' },
              run: () => { workspaceRequest.set({ path, displayTitle }) },
            }]
          },
        }), 'model-guard: workspace menu action')

        scope.slots.inject('contextMenu.icon', () => scope.slots.register({
          name: 'contextMenu.icon',
          key: 'workspace.model-guard',
        }, WorkspaceMenuIcon))

        scope.slots.inject('shell.overlay', () => scope.slots.register({
          name: 'shell.overlay',
          id: 'model-guard-workspace-rule',
          locale: NS,
        }, WorkspaceRuleHost))
      })
    }

    return {
      /** Services the guard and its Settings page read. */
      inject: ['slots', 'sessions', 'locale', 'conversation', 'configForms', 'remote', 'remote.session'],
      apply,
    }
  },
})
