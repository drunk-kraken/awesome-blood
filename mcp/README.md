# blood-docs-mcp (unofficial), by The Drunk Kraken

A free MCP server that lets your AI agent search tested Blood examples instead of guessing. Blood is new and pre-alpha, and most coding models have not learned it yet. This server indexes the 15 free [Blood by Example](../examples/) pages in this repository plus the free [AGENTS.md Lite](../free/AGENTS.md) rules, and returns the matching tested code.

- No dependencies. Node.js 18 or newer.
- Runs locally over stdio. Nothing is sent anywhere.
- MIT license.

**Unofficial. Not affiliated with Anomaly or the Blood team.** Targets Blood v0.0.25.

## Tools

| Tool | Input | Output |
|---|---|---|
| `search_blood_docs` | `query`, optional `limit` (1-20), optional `kind` (`recipe` for examples, `reference` for the rules file) | ranked matches with id, title, snippet and source |
| `get_blood_doc` | `id` such as `E21` or `REF02` | full text, including tested Blood code and the test that checks it |
| `list_blood_recipes` | none | all example ids and titles |

## Install

Clone this repository, then point your MCP client at `mcp/src/server.mjs` with an absolute path.

```sh
git clone <this repository URL>
cd awesome-blood/mcp
node test.mjs
```

### Claude Code

```sh
claude mcp add blood-docs -- node /absolute/path/to/awesome-blood/mcp/src/server.mjs
```

### Claude Desktop

In `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "blood-docs": {
      "command": "node",
      "args": ["/absolute/path/to/awesome-blood/mcp/src/server.mjs"]
    }
  }
}
```

### Cursor

In `.cursor/mcp.json` in your project (or `~/.cursor/mcp.json` for all projects):

```json
{
  "mcpServers": {
    "blood-docs": {
      "command": "node",
      "args": ["/absolute/path/to/awesome-blood/mcp/src/server.mjs"]
    }
  }
}
```

### opencode

In `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "blood-docs": {
      "type": "local",
      "command": ["node", "/absolute/path/to/awesome-blood/mcp/src/server.mjs"],
      "enabled": true
    }
  }
}
```

## Try it

Ask your agent: "Using blood-docs, how do I parse CSV in Blood?" It should call `search_blood_docs` and then `get_blood_doc`.

## Limits

- Search is keyword based. It does not compile or run code. Always verify with `blood check` and `blood test`.
- The index is the free material in this repository. The [Blood Recipes / Cookbook](https://whop.com/checkout/plan_E7XwVm8mVbmic) (52 tested recipes) and the [Blood AI Context Pack](https://whop.com/checkout/plan_5ZYZEAnVZLJKb) go further.

## Files

- `src/server.mjs`: stdio MCP server
- `src/lib.mjs`: search library
- `data/`: free examples (`recipes.json`, `notes.json`) and the free rules file (`REFERENCE.md`)
- `test.mjs`: `node test.mjs`

## License

MIT. See [LICENSE](LICENSE). Blood is MIT-licensed by its authors: https://github.com/anomalyco/blood
