# Blood vs Rust (unofficial)

**by The Drunk Kraken** · Blood v0.0.25

> **Unofficial. Not affiliated with Anomaly or the Blood team.**

A short, practical comparison for Rust developers looking at [Blood](https://github.com/anomalyco/blood). Blood examples on this page come from [`examples/`](examples), which passes `blood test` (3 tests).

## At a glance

| | Rust | Blood |
|---|---|---|
| Memory safety | Ownership and borrowing, with lifetimes (`'a`) | Ownership and borrowing checked at compile time, lifetimes inferred, no annotations |
| Errors | `Result<T, E>` and `?` | `fails { E }` in the signature and `?`; `??` for a default |
| Side effects | Implicit | Declared with `needs { ... }`, supplied with `provide { ... }`, easy to fake in tests |
| Paths | `crate::module::item`, `use` | No imports; dotted paths such as `std.text.join` |
| Mutability | `let mut` | `let` is mutable; no `mut` on bindings |
| Enums | `Option::Some(x)` | `.Some(x)`; test with `if x is .Some(v)` |
| Methods | `impl` blocks | Functions named `Type.name` |
| Testing | `#[test]` | `test "name" { ... }`, run with `blood test` |
| Packages | Cargo and crates.io | `blood pkg`; first-party packages by name, community packages from Git; no central registry |
| Maturity | Stable, large ecosystem | Pre-alpha, breaking changes before 1.0 |

## Side by side

### Errors

```rust
fn double_parsed(s: &str) -> Result<i64, ParseIntError> {
    let n = s.parse::<i64>()?;
    Ok(n * 2)
}
```

```blood
pub fn double_parsed(s: str) -> i64 fails { std.Malformed, std.Overflow } {
    let n = std.num.parse_i64(s)?
    n * 2
}
```

### Counting words

```rust
let mut counts: HashMap<String, u64> = HashMap::new();
for w in text.split_whitespace() {
    *counts.entry(w.to_string()).or_insert(0) += 1;
}
```

```blood
let counts: Map<str, u64> = Map.new()
for w in text.split_whitespace() {
    counts.insert(w.clone(), (counts.get(w) ?? 0) + 1)
}
```

### Match

```rust
match s {
    Shape::Circle(r) => std::f64::consts::PI * r * r,
    Shape::Square(a) => a * a,
}
```

```blood
match s {
    .Circle(r) => 3.141592653589793 * r * r,
    .Square(a) => a * a,
}
```

The Rust snippets are for comparison and were not compiled. The Blood code is in [`examples/main.blood`](examples/main.blood).

## Habits to drop

- No `let mut`, no semicolons, no `::`, no `#[derive(...)]` (Blood uses `@derive(...)`).
- No lifetime parameters.
- `self` is not a receiver name; name the receiver like any parameter.
- Strings held in structs don't copy implicitly; clone when you need a second owner.

## When to pick which

- **Rust** if you need stability, crates.io, and a mature toolchain.
- **Blood** if you want Rust-style safety with less annotation, declared effects, built-in property testing and model checking, and you accept pre-alpha breakage.

## Go deeper

- [Blood Cheat Sheet for Rust Developers](https://whop.com/checkout/plan_fG5EIGqIBDe2W): PDF cheat sheet (unofficial, USD 7).
- [Blood by Example](https://drunk-kraken.github.io/blood-by-example/): free tested examples and tutorials.
- [Awesome Blood (unofficial)](https://github.com/drunk-kraken/awesome-blood).

**Unofficial. Not affiliated with Anomaly or the Blood team.**
