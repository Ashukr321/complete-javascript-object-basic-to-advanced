# Level 05 — Copying & Merging Objects 🟡

> Avoid the #1 source of bugs: accidental mutation through shared references.

## Shallow copy — top level only

```js
const original = { a: 1, nested: { b: 2 } };

const copy1 = { ...original };          // spread
const copy2 = Object.assign({}, original); // Object.assign

copy1.a = 99;          // ✅ original.a unchanged (primitive copied)
copy1.nested.b = 99;   // ❌ original.nested.b ALSO changes (nested still shared!)
```

A shallow copy duplicates the top-level keys but the **nested objects are still shared**.

## Deep copy — fully independent

| Method | Pros | Cons |
| --- | --- | --- |
| `JSON.parse(JSON.stringify(obj))` | simple, fast | loses functions, `undefined`, symbols, turns `Date` into a string, breaks on circular refs |
| `structuredClone(obj)` | native, handles Date/Map/Set, circular refs | no functions, no DOM nodes (Node 17+) |
| `_.cloneDeep(obj)` (lodash) | handles everything | external dependency |

```js
const deep = structuredClone(original);
deep.nested.b = 999;
original.nested.b; // 2 — safe!
```

## Merging objects

```js
const defaults = { theme: "light", lang: "en" };
const prefs = { theme: "dark", notifications: true };

// Right side wins on conflicts
const config = { ...defaults, ...prefs };
// { theme: 'dark', lang: 'en', notifications: true }
```

⚠️ `Object.assign(defaults, prefs)` **mutates** `defaults`. Use `Object.assign({}, a, b)` or spread to keep originals safe.

---

## ✍️ Practice questions

1. Shallow-copy an object two ways (spread and `Object.assign`).
2. Show the shallow-copy trap: mutate a nested object and watch the original change.
3. Deep-copy with `structuredClone` and prove the nested object is now independent.
4. Show one thing `JSON.parse(JSON.stringify())` loses (a function or a `Date`).
5. Merge `defaults` and `userPrefs` so user values win, without mutating `defaults`.
6. Write your own `deepClone(obj)` recursively (no library).

### 🧠 Interview questions

1. Shallow vs deep copy — what's the difference?
2. List 3 ways to shallow copy. Which is most common?
3. Why does `JSON.parse(JSON.stringify(obj))` fail with functions?
4. What is `structuredClone()` and when do you use it?
5. Difference between `{...a, ...b}` and `Object.assign(a, b)`?
6. Write a deep clone without a library.

---

▶️ `node 05-copying-and-merging/examples.js`  *(needs Node 17+ for structuredClone)*
