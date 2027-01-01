# Awesome Blood (unofficial)

**by The Drunk Kraken**

**Website:** [Blood by Example](https://drunk-kraken.github.io/blood-by-example/): 37 tested Blood examples and 5 tutorials.

**Guides:** [Blood Harbor Guides](https://drunk-kraken.github.io/blood-harbor/guides/): unofficial step-by-step guides to install Blood, write your first program, set up your editor and compare Blood with Rust, Go and Zig.

A curated, practical map for people learning [Blood](https://github.com/anomalyco/blood), Anomaly's new systems programming language. Official links first, then free tested examples, a free rules file for coding agents, and a free docs search server for AI tools.

> **Unofficial. Not affiliated with Anomaly or the Blood team.** Blood is MIT-licensed by its authors.
>
> Blood is early pre-alpha and changes often, with no backward compatibility before 1.0. Everything here targets **Blood v0.0.25**. If your `blood --version` differs, trust the compiler and the official `blood guide`.

## Contents

- [Quick start](#quick-start)
- [Official resources](#official-resources)
- [Community resources](#community-resources)
- [Free from The Drunk Kraken](#free-from-the-drunk-kraken)
- [Blood by Example: free examples](#blood-by-example-free-examples)
- [Learn faster](#learn-faster)
- [License](#license)

## Quick start

Install Blood (macOS and Linux; Windows is experimental, see the official README):

```sh
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh &&
  sh install.sh
export PATH="$HOME/.blood/bin:$PATH"

blood new hello && cd hello
blood test
blood run
```

Then keep these three commands close:

| Command | What it does |
|---|---|
| `blood guide` | Prints the built-in one-screen start. Works offline. |
| `blood guide <topic>` | One reference card, e.g. `blood guide ownership`, `blood guide effects`, `blood guide traps`. |
| `blood guide std` | Everyday standard library signatures. |
| `blood check` / `blood test` | Check and test your project. Run both after every change, especially when an AI agent wrote the code. |
| `blood map --sig 'std.text.*'` | Look up standard library APIs by pattern. |

Five things that trip up people (and AI models) coming from Rust, Go or TypeScript:

- Files start with `namespace app`. There are no imports; use dotted paths like `std.text.join(...)`, never `::`.
- No trailing semicolons.
- `let x: u64 = 0` is already mutable. There is no `let mut`.
- Enum values start with a dot: `.Some(x)`, `.None`, `.Ok(v)`. Test them with `if x is .Some(v) { ... }`.
- Functions declare what they use and what can fail: `fn f(x: T) -> U needs { S } fails { E }`. Propagate with `?`, default with `??`.

The full free list is in [free/AGENTS.md](free/AGENTS.md).

## Official resources

- [anomalyco/blood](https://github.com/anomalyco/blood): compiler, standard library, first-party packages, examples and tools. MIT license.
- [Blood website](https://blood-lang.org): overview, install and feature tour.
- [Releases](https://github.com/anomalyco/blood/releases): prebuilt compilers, checksums and release notes.
- [Blood guides](https://github.com/anomalyco/blood/blob/HEAD/docs/guide/README.md): the source of the `blood guide` cards (language, ownership, effects, bytes, packages, concurrency, testing, UI, performance, FFI, style, naming, traps, upgrading).
- [Coding-agent skill](https://github.com/anomalyco/blood/blob/HEAD/skills/blood/SKILL.md): official instructions for AI agents writing Blood.
- [Examples index](https://github.com/anomalyco/blood/blob/HEAD/examples/README.md) and [starter examples](https://github.com/anomalyco/blood/tree/HEAD/skills/blood/examples).
- [Editor support](https://github.com/anomalyco/blood/blob/HEAD/editors/README.md): VS Code, Cursor, Zed, Neovim, Sublime Text. `blood lsp` is the language server.
- [Tree-sitter grammar](https://github.com/anomalyco/tree-sitter-blood).
- [Build targets](https://github.com/anomalyco/blood/blob/HEAD/docs/targets.md).
- [Security policy](https://github.com/anomalyco/blood/blob/HEAD/.github/SECURITY.md): what Blood does and doesn't protect yet.
- [llms.txt](https://blood-lang.org/llms.txt): short official notes for AI tools.

## Community resources

- [Official Discord](https://discord.gg/blood-lang): linked from the Blood website.
- [GitHub Issues](https://github.com/anomalyco/blood/issues): bug reports and ideas.
- [Hacker News launch discussion](https://news.ycombinator.com/item?id=51013015).
- [The Blood Programming Language Guide](https://github.com/MLgentDev/blood-guide): community web edition of `blood guide` with search.
- [Bloodhound](https://github.com/dylang/bloodhound): syntax highlighting for Blood files on GitHub.
- [ij-blood](https://github.com/jonnyzzz/ij-blood): Blood support for IntelliJ-based IDEs.
- [hashgraph-online/awesome-blood](https://github.com/hashgraph-online/awesome-blood): a larger catalog of community packages and apps.
- [Benchmarks](https://github.com/anomalyco/blood-benchmarks).
- [Tokiobleeds](https://github.com/yuriharrison/Tokiobleeds): community library for nonblocking TCP and bounded parallel work, tested with Blood 0.0.28.

Know a good Blood resource? Open an issue or a pull request.

## Free from The Drunk Kraken

- **[Angiogen](https://github.com/drunk-kraken/angiogen)**: a slime mold grown in Blood. Tens of thousands of agents simulated and rendered in a ~47 KB WebAssembly module, with genomes you swap using `provide`. [Play it in your browser](https://drunk-kraken.github.io/angiogen/).
- **[AGENTS.md Lite](free/AGENTS.md)**: short Blood rules for coding agents (Claude Code, Cursor, opencode, Codex and others). Copy it to the root of your Blood project as `AGENTS.md` so your agent stops writing Rust-flavored Blood. Also available on [Whop](https://whop.com/checkout/plan_YLwKF7F8r0CVO) at no cost.
- **[blood-docs-mcp](mcp/)**: a free, dependency-free MCP server (Node.js 18+, stdio, MIT) that lets your AI agent search the free tested examples and the rules file instead of guessing Blood syntax. Install instructions for Claude, Cursor and opencode are in [mcp/README.md](mcp/README.md).
- **[Blood by Example](https://drunk-kraken.github.io/blood-by-example/)**: the website, with 37 tested example pages and 5 tutorials.
- **[Blood by Example examples in this repo](examples/)**: 15 free tested example pages, listed below.

## Tools and templates for Blood projects

Free, MIT-licensed, tested with Blood v0.0.25:

- **[blood-docs](https://github.com/drunk-kraken/blood-docs)**: generate API docs for a Blood package as Markdown, HTML and JSON from `///` doc comments. `--check` fails CI when a public item is undocumented.
- **[blood-pkg-index](https://github.com/drunk-kraken/blood-harbor) (Blood Harbor)**: searchable index of first-party and community Blood packages, with the exact `blood pkg add` command for each.
- **[blood-deploy-templates](https://github.com/drunk-kraken/blood-deploy-templates)**: Docker image, Fly.io config, static WebAssembly site for Vercel, and a GitHub Actions workflow for Blood.
- **[blood-tui-starter](https://github.com/drunk-kraken/blood-tui-starter)**: terminal task list on the `tui` package, with headless tests.
- **[blood-snippets](https://github.com/drunk-kraken/blood-snippets)**: 17 editor snippets for VS Code, Cursor and Neovim.
- **[Blood vs Go and Blood vs Rust](comparisons/)**: side-by-side comparisons with tested Blood examples (unofficial).

## Blood by Example: free examples

- [How to reverse a string in Blood](examples/01-reverse-a-string.md)
- [Count word frequency in Blood with a Map](examples/05-word-frequency.md)
- [Parse a string to an integer in Blood](examples/11-parse-string-to-int.md)
- [Read a text file in Blood](examples/16-read-file.md)
- [Read standard input in Blood](examples/19-read-stdin.md)
- [Read an environment variable in Blood](examples/20-environment-variable.md)
- [Encode and decode JSON in Blood](examples/21-json-encode-decode.md)
- [Parse CSV in Blood](examples/22-parse-csv.md)
- [Use regular expressions in Blood](examples/24-regex-match.md)
- [Define and handle custom errors in Blood](examples/26-custom-errors.md)
- [Mock a dependency in Blood tests with services](examples/27-mock-dependency-tests.md)
- [Run tasks in parallel in Blood](examples/28-parallel-tasks.md)
- [Parse command-line arguments in Blood](examples/30-command-line-arguments.md)
- [Build a JSON HTTP server in Blood](examples/31-http-server.md)
- [Blood error handling for Go developers](examples/34-errors-for-go-developers.md)

## Learn faster

If the free material helps and you want the rest of the chart, these unofficial packs are ready to use. All target Blood v0.0.25, and buyers get free updates.

| Pack | What you get | Price |
|---|---|---|
| [Blood Everything Bundle](https://whop.com/checkout/plan_gHnxlBqbMUIr8) | Every paid Blood pack below, in one chest | USD 29 |
| [Blood Starter Templates](https://whop.com/checkout/plan_LVd5EaOacVzd5) | Six ready-to-run projects (CLI app, HTTP service, workspace, JSON config and more) | USD 12 |
| [Blood AI Context Pack](https://whop.com/checkout/plan_5ZYZEAnVZLJKb) | Full stdlib reference, common AI mistakes, and ready files for Cursor, Claude Code and opencode | USD 12 |
| [Blood Recipes / Cookbook](https://whop.com/checkout/plan_E7XwVm8mVbmic) | 52 tested recipes for everyday tasks | USD 11 |
| [Blood for Go Developers](https://whop.com/checkout/plan_fqKehvRFXdwo4) | Side-by-side guide from Go to Blood | USD 7 |
| [Blood for TypeScript Developers](https://whop.com/checkout/plan_7Qd9cQWQNlztj) | Side-by-side guide from TypeScript to Blood | USD 7 |
| [Blood Cheat Sheet for Rust Developers](https://whop.com/checkout/plan_fG5EIGqIBDe2W) | Rust-to-Blood cheat sheet (PDF) | USD 7 |

## License

The code and original material in this repository are under the [MIT License](LICENSE), copyright The Drunk Kraken.

Blood, its standard library and its documentation are MIT-licensed by their authors: [anomalyco/blood](https://github.com/anomalyco/blood). This repository links to them and does not redistribute the compiler.

**Unofficial. Not affiliated with Anomaly or the Blood team.**
