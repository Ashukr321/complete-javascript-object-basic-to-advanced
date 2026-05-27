# Level 07 — Object Immutability 🔴

> Freeze, seal, and protect your data from accidental change.

## freeze vs seal vs preventExtensions

| Method | Add props | Delete props | Modify values |
| --- | --- | --- | --- |
| `Object.preventExtensions()` | ❌ | ✅ | ✅ |
| `Object.seal()` | ❌ | ❌ | ✅ |
| `Object.freeze()` | ❌ | ❌ | ❌ |

```js
const obj = { x: 1, nested: { y: 2 } };
Object.freeze(obj);

obj.x = 99;        // ignored (TypeError in strict mode)
obj.z = 0;         // ignored
delete obj.x;      // ignored

obj.nested.y = 99; // ⚠️ WORKS — freeze is SHALLOW!
```

## freeze is shallow → use deepFreeze

```js
function deepFreeze(obj) {
  for (const name of Object.getOwnPropertyNames(obj)) {
    const value = obj[name];
    if (value && typeof value === "object") deepFreeze(value);
  }
  return Object.freeze(obj);
}
```

## `const` vs `Object.freeze()` — they protect different things

- **`const`** stops **rebinding** — you can't point the variable at a new object, but you CAN
  mutate the object's contents.
- **`Object.freeze()`** stops **mutation** — contents can't change, but you CAN rebind the variable.
- For truly immutable data you want **both**: `const x = Object.freeze({...})`.

```js
const a = { v: 1 };
a.v = 2;        // ✅ allowed — const only blocks reassigning `a`
// a = {};      // ❌ TypeError — can't rebind a const
```

Check frozen state with `Object.isFrozen(obj)`.

---

## ✍️ Practice questions

1. Freeze an object; try to add, change, and delete — show nothing happens.
2. Demonstrate the shallow-freeze gap by mutating a nested object after freezing.
3. Write `deepFreeze(obj)` and prove the nested object is now protected.
4. Show that `const` blocks rebinding but NOT mutation.
5. Use `Object.seal()` and show values can change but new keys can't be added.
6. Check whether an object is frozen with `Object.isFrozen`.

### 🧠 Interview questions

1. `freeze` vs `seal` vs `preventExtensions`?
2. Does `freeze` make an object deeply immutable? Why not?
3. Write `deepFreeze`.
4. `const` vs `Object.freeze()`?
5. How do you check if an object is frozen?
6. When use `seal` over `freeze`?

---

▶️ `node 07-object-immutability/examples.js`
