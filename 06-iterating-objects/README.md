# Level 06 — Iterating Objects 🟡

> Loop over keys/values the right way — and avoid the classic pitfalls.

## The four main ways

```js
const obj = { a: 1, b: 2, c: 3 };

// 1. for...in — own + INHERITED enumerable keys (guard with hasOwnProperty)
for (const key in obj) {
  if (Object.hasOwn(obj, key)) console.log(key, obj[key]);
}

// 2. Object.keys()   → ['a','b','c']  (own enumerable keys)
// 3. Object.values() → [1, 2, 3]      (own enumerable values)
// 4. Object.entries()→ [['a',1],...]  (own enumerable [key,value] pairs)
for (const [key, val] of Object.entries(obj)) {
  console.log(`${key} = ${val}`);
}
```

## `for...in` vs `for...of`

| Feature | `for...in` | `for...of` |
| --- | --- | --- |
| Works on | any object | iterables (Array, Map, Set, String) |
| Iterates | keys (strings) | values |
| Sees inherited props | yes (guard it!) | n/a |
| Plain object `{}` | ✅ works | ❌ TypeError (not iterable) |

> Use `Object.entries()` + `for...of` to loop a plain object by value safely.

## Advanced: seeing hidden & symbol keys

```js
const sym = Symbol("id");
const obj = { a: 1, [sym]: 99 };
Object.defineProperty(obj, "hidden", { value: 42, enumerable: false });

Object.keys(obj);                 // ['a']
Object.getOwnPropertyNames(obj);  // ['a', 'hidden']   (+ non-enumerable)
Object.getOwnPropertySymbols(obj);// [Symbol(id)]
Reflect.ownKeys(obj);             // ['a', 'hidden', Symbol(id)]  (everything)
```

## Transform pattern (preview of Level 8)

```js
// filter an object: keep only cheap items
const prices = { apple: 1.5, banana: 0.5, cherry: 3.0 };
const cheap = Object.fromEntries(
  Object.entries(prices).filter(([, p]) => p < 2)
);
// { apple: 1.5, banana: 0.5 }
```

---

## ✍️ Practice questions

1. Loop `obj` with `for...in` and a `hasOwn` guard.
2. Print all values using `Object.values()`.
3. Use `Object.entries()` + `for...of` to print `key = value`.
4. Show that `for...of` on a plain object throws (catch the error).
5. Sum all the numeric values of an object.
6. Filter an object to keep only entries whose value passes a test (use entries + fromEntries).
7. List a non-enumerable property using `getOwnPropertyNames`.

### 🧠 Interview questions

1. Difference between `for...in` and `Object.keys()`?
2. Why guard `for...in` with `hasOwnProperty`/`Object.hasOwn`?
3. Why can't you `for...of` a plain object?
4. What does `Object.entries()` return; how do you filter an object with it?
5. How do you iterate symbol-keyed properties?
6. What is `Reflect.ownKeys()` and when use it over `Object.keys()`?

---

▶️ `node 06-iterating-objects/examples.js`
