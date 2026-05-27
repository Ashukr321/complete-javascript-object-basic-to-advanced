# Level 02 — Properties & Descriptors 🟢

> Deep control over how each property behaves.

## Dot vs bracket notation

```js
const obj = { name: "JS", "full-name": "JavaScript" };

obj.name;          // dot — clean, but the key must be a valid identifier
obj["full-name"];  // bracket — needed for special chars & dynamic keys

const key = "name";
obj[key];          // bracket — when the key lives in a variable
```

**Rule of thumb:** use dot by default; use bracket when the key has spaces/dashes or is computed at runtime.

## Property descriptors

Every property secretly has a **descriptor** — settings that control it:

| Attribute | Default | Meaning |
| --- | --- | --- |
| `value` | `undefined` | the stored value |
| `writable` | `true` | can the value be reassigned? |
| `enumerable` | `true` | does it show up in `for...in` / `Object.keys()`? |
| `configurable` | `true` | can the descriptor be changed / the property deleted? |

Set them with `Object.defineProperty`:

```js
Object.defineProperty(obj, "PI", {
  value: 3.14159,
  writable: false,     // can't reassign
  enumerable: true,
  configurable: false, // can't delete or redefine
});
```

## Getters & setters

A `get`/`set` looks like a property from the outside but runs a function inside —
great for computed/derived values.

```js
const user = {
  _first: "John",
  _last: "Doe",
  get fullName() { return `${this._first} ${this._last}`; },
  set fullName(v) { [this._first, this._last] = v.split(" "); },
};
user.fullName;            // "John Doe"  (no parentheses!)
user.fullName = "Jane Smith";
```

## Checking if a property exists

```js
const obj = { a: 1, b: undefined };

"a" in obj;                 // true  — own OR inherited
obj.hasOwnProperty("a");    // true  — own only
obj.b !== undefined;        // false — BUG: fails when value is actually undefined
obj?.c?.d;                  // undefined — optional chaining, no crash
```

---

## ✍️ Practice questions

1. Read `obj["first-name"]` and a dynamic key from a variable using bracket notation.
2. Use `Object.defineProperty` to add a read-only `version` property; prove it can't be changed.
3. Add an `enumerable: false` property and show it's hidden from `Object.keys()`.
4. Write a `temperature` object with a `celsius` value and a `fahrenheit` getter/setter.
5. Given `{ a: 1, b: undefined }`, write a function that correctly reports whether key `b` *exists*.
6. Use optional chaining to safely read a deeply-nested key that may not exist.

### 🧠 Interview questions

1. Difference between the `in` operator and `hasOwnProperty`?
2. What do `writable`, `enumerable`, and `configurable` mean? Real use case for each?
3. How do you create a truly read-only property?
4. Getter vs a regular method — what's the difference?
5. When do you prefer bracket notation over dot?
6. What happens when you modify a non-writable property in strict mode?

---

▶️ `node 02-properties-and-descriptors/examples.js`
