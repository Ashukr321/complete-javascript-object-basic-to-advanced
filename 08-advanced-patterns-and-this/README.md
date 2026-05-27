# Level 08 — Advanced Patterns & `this` 🔴

> Senior-level topics that set you apart in interviews.

## The 4 rules of `this`

| Rule | Call form | `this` is... |
| --- | --- | --- |
| 1. Implicit | `obj.method()` | `obj` (the thing left of the dot) |
| 2. Explicit | `fn.call(ctx)` / `apply` / `bind` | whatever you pass as `ctx` |
| 3. `new` | `new Fn()` | the brand-new object |
| 4. Arrow | `() => {}` | **inherited** from the enclosing scope (lexical) |

> Arrow functions have **no own `this`** — they ignore `call/apply/bind`.

## call / apply / bind

```js
function greet(greeting) { return `${greeting}, ${this.name}`; }

greet.call({ name: "Alice" }, "Hello");   // "Hello, Alice"  (args listed)
greet.apply({ name: "Bob" }, ["Hi"]);     // "Hi, Bob"       (args in an array)
const bound = greet.bind({ name: "Cam" }); // returns a NEW function
bound("Hey");                              // "Hey, Cam"
```

- `call` → args one by one. `apply` → args as an array. `bind` → returns a reusable bound fn.

## Proxy & Reflect — intercept operations

```js
const scores = new Proxy({}, {
  get: (t, p) => (p in t ? t[p] : `'${p}' not found`),
  set: (t, p, v) => {
    if (typeof v !== "number") throw new TypeError("Numbers only!");
    t[p] = v;
    return true;
  },
});
```

## WeakMap — truly private object data

A `WeakMap` keyed by the instance keeps data private and lets it be garbage-collected with the object.

```js
const _balance = new WeakMap();
class Account {
  constructor(n) { _balance.set(this, n); }
  getBalance() { return _balance.get(this); }
}
```

## JSON.stringify gotchas

- Functions, `undefined`, and Symbols → **dropped**.
- `NaN` / `Infinity` → `null`.
- `Date` → ISO string.
- Circular references → **throws**.

## Transform an object: entries → map/filter → fromEntries

```js
const prices = { apple: 1.5, banana: 0.5 };
const doubled = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 2])
);
```

---

## ✍️ Practice questions

1. Predict `this` for an implicit method call vs an arrow property.
2. Use `call`, `apply`, and `bind` on the same function.
3. Build a Proxy that returns a friendly message for missing keys.
4. Build a Proxy `set` trap that rejects non-string values.
5. Implement a `Counter` class with a private count using a `WeakMap`.
6. Show what `JSON.stringify` drops (function, undefined, symbol).
7. Double every value of an object using entries + map + fromEntries.

### 🧠 Interview questions

1. Explain the 4 rules of `this`.
2. `call` vs `apply` vs `bind`?
3. Why do arrow functions not have their own `this`?
4. What is a Proxy — give a real use case.
5. What does `JSON.stringify` do with functions/undefined/symbols?
6. How do `entries()` + `fromEntries()` transform an object?
7. WeakMap pattern for private data — how and why?

---

▶️ `node 08-advanced-patterns-and-this/examples.js`
