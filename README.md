# Directory model guard

English | [中文](README.zh.md)

Chinese: **模型守卫** (`dsh-model-guard`)

Sets a model whitelist for each workspace folder. When the model selected in a
Session is not allowed in that Session's current folder, the composer locks and
the model selector turns red. While the Session is idle, the send button is red
too. The message cannot be sent until another model is chosen or the rule is
changed. Requires DSH **0.2.3-alpha.3** or newer, which provides the
`models` Remote namespace used by the Settings page and the default-model
fallback.

## Install

```sh
dsh plugin --profile web add dsh-model-guard
```

Or install the GitHub source directly:

```sh
dsh plugin --profile web add github:lawrsp/dsh-model-guard
```

In the Web UI, the same package can be installed from **Plugins → Add plugin**.

## Use

1. Open **Settings** and choose **Model guard**.
2. Choose **Add directory rule**.
3. Enter an absolute folder path, or choose **Use current workspace**.
4. Select the models that may be used there, then choose **Save rule**.
5. Return to a Session in that folder. The model selector stays usable while
   the composer is locked, because changing the model is how you clear the
   block.

For a faster path, open a Workspace's **...** menu (or right-click the
Workspace header) and choose **Set model whitelist**. When that directory
already has an exact rule, the entry reads **Edit model whitelist** and opens an
editor with the current selection. The dialog is fixed to that Workspace's
path. When an exact rule exists, it also offers **Delete rule**. If the folder
has no exact rule but inherits a parent rule, the dialog starts from the
inherited models and says that saving creates an override for this folder.

Paths are normalized to forward slashes. A rule applies to its directory and
all descendants; the deepest matching rule wins. A directory with no matching
rule, whether its own or inherited from an ancestor, is unrestricted. A rule with no
selected models blocks every model in that folder once a model is selected.
Before a Session records its own model selection, the guard checks the
profile's current default model, so opening a fresh Session already shows the
blocked state when that default is not allowed.

## Model keys

The Settings page lists the Host's model catalog. A manually entered key may be:

- `provider/model` — one exact model route;
- `model` — that model id under any provider;
- `provider/*` — every model from one provider;
- `*` — every model.

## Screenshots

![The composer locked with a red model selector, a red send button, and a Model restricted badge](assets/composer-blocked.png)

![The Model guard settings page with directory rules and their allowed models](assets/settings.png)

![The quick rule editor showing the model catalog and selected models](assets/rule-dialog.png)

## Storage and limitations

Rules are the plugin entry's volatile `rules` configuration. The config editor
persists them in the active DSH profile, so every browser connected to that
profile reads and edits the same whitelist, and the rules survive reloads and
restarts. A different profile keeps its own rules.

The composer guard is the user-facing rejection. The Host also installs an
`agent/pre-step` safety net: when a step's active model is not allowed in the
Session's directory, the step is rejected before any model request. Because DSH
acknowledges `session/prompt` before pre-step, a direct Session API prompt can
be acknowledged and then end as a blocked turn instead of receiving an
immediate RPC error; it produces no model response. The model selector is tinted
whenever a rule blocks the active model. While the Session is idle the send
button is red too; while a turn is running, the primary button remains Stop and
keeps its normal color.
