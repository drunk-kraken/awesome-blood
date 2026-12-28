# Blood vs Go (unofficial)

**by The Drunk Kraken** · Blood v0.0.25

> **Unofficial. Not affiliated with Anomaly or the Blood team.**

A short, practical comparison for Go developers looking at [Blood](https://github.com/anomalyco/blood). Blood examples on this page come from [`examples/`](examples), which passes `blood test` (3 tests).

## At a glance

| | Go | Blood |
|---|---|---|
| Memory | Garbage collector | Ownership checked at compile time, no GC, no lifetime annotations |
| Errors | `if err != nil` and returned `error` values | `fails { E }` in the signature, `?` to propagate, `??` for a default |
| Side effects | Implicit | Declared with `needs { ... }` and supplied with `provide { ... }` |
| Packages | `import`, `go.mod`, module proxy | No imports; dotted paths. First-party packages with `blood pkg add name`, community packages from Git. No central registry |
| Statements | Semicolons inserted, braces | No semicolons; newlines separate statements |
| Mutability | `:=` variables are assignable | `let x = 0` is already mutable; no `let mut` |
| Concurrency | Goroutines and channels | Structured tasks (`fork`, scopes) |
| Maturity | Stable, large ecosystem | Pre-alpha, breaking changes before 1.0 |
| Output | Native binaries | Native binaries and WebAssembly |

## Side by side

### Errors

```go
n, err := strconv.ParseInt(s, 10, 64)
if err != nil {
    return 0, err
}
return n * 2, nil
```

```blood
pub fn double_parsed(s: str) -> i64 fails { std.Malformed, std.Overflow } {
    let n = std.num.parse_i64(s)?
    n * 2
}
```

### Loops

```go
total := int64(0)
for _, x := range xs {
    total += x
}
```

```blood
let total: i64 = 0
for x in xs { total += x }
```

### Maps

```go
counts := map[string]uint64{}
for _, w := range strings.Fields(text) {
    counts[w]++
}
```

```blood
let counts: Map<str, u64> = Map.new()
for w in text.split_whitespace() {
    counts.insert(w.clone(), (counts.get(w) ?? 0) + 1)
}
```

### Choosing between shapes

```go
switch v := s.(type) {
case Circle:
    return math.Pi * v.R * v.R
case Square:
    return v.A * v.A
}
```

```blood
match s {
    .Circle(r) => 3.141592653589793 * r * r,
    .Square(a) => a * a,
}
```

The Go snippets are for comparison and were not compiled. The Blood code is in [`examples/main.blood`](examples/main.blood).

## Habits to drop

- Don't write `if err != nil` chains: declare `fails { ... }` and use `?`.
- Don't add semicolons or `::` paths.
- Don't look for `interface{}`: use enums, traits and generics.
- Methods are functions named `Type.name`, written outside the struct.

## When to pick which

- **Go** if you need a stable language, a huge library ecosystem, and simple deployment today.
- **Blood** if you want to experiment with compile-time memory safety without a GC, declared effects, and very fast checks, and you accept pre-alpha breakage.

## Go deeper

- [Blood for Go Developers](https://whop.com/checkout/plan_fqKehvRFXdwo4): full side-by-side guide (unofficial, USD 7).
- [Blood by Example](https://drunk-kraken.github.io/blood-by-example/): free tested examples, including [Blood error handling for Go developers](https://github.com/drunk-kraken/awesome-blood/blob/main/examples/34-errors-for-go-developers.md).
- [Awesome Blood (unofficial)](https://github.com/drunk-kraken/awesome-blood).

**Unofficial. Not affiliated with Anomaly or the Blood team.**
