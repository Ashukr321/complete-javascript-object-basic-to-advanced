# Level 01 — Object Creation & Memory 🟢

> How objects are born and how they live in your computer's memory.

## What is an object?

An object is a container that groups related data (and behavior) under **named keys**.
Instead of three loose variables:

```js
let userName = "Alice";
let userAge = 25;
let userCity = "Delhi";
```

…you bundle them together:

```js
const user = { name: "Alice", age: 25, city: "Delhi" };
```

## The 4 ways to create an object

| Way | When to use it | Privacy? |
| --- | --- | --- |
| **Object literal** `{}` | 90% of the time — quick, one-off objects | No |
| **Constructor function** `new Fn()` | Many similar objects (pre-ES6 style) | No |
| **`Object.create(proto)`** | You need explicit prototype control | No |
| **Factory function** | You want private data via closures | ✅ Yes |

## The one memory idea you must never forget

- **Primitives** (number, string, boolean, …) are copied **by value**.
- **Objects** are copied **by reference** — the variable holds a *pointer*, not the data.

```js
let a = { x: 1 };
let b = a;        // b points to the SAME object
b.x = 99;
console.log(a.x); // 99  ← a changed too!
```

To get an independent copy, make a (shallow) copy: `let c = { ...a }`.

---

## ✍️ Practice questions

Open [`practice.js`](./practice.js) and solve these. Answers in [`solutions.js`](./solutions.js).

1. Create a `book` object literal with `title`, `author`, and `year`.
2. Use ES6 **shorthand** to build a `point` object from existing `x` and `y` variables.
3. Use a **computed key** to build `{ level_1: true }` where `1` comes from a variable.
4. Write a constructor function `Movie(title, year)` and create two movies with `new`.
5. Use `Object.create()` so a `dog` object inherits a `speak()` method from an `animal` object.
6. Write a `createBankAccount(balance)` **factory** with a private balance and `deposit` / `getBalance` methods.
7. Predict the output: copy an object with `=`, mutate the copy, log the original. Then fix it with spread.

### 🧠 Interview questions (say the answers out loud)

1. What are the four ways to create an object? What are the trade-offs?
2. What does the `new` keyword do, step by step?
3. What is the difference between passing an object vs a primitive into a function?
4. How does a factory function differ from a constructor function?
5. When would you use `Object.create(null)`?
6. Why does `b = a` not copy an object, and how do you fix it?

---

▶️ Run the lesson: `node 01-object-creation-and-memory/examples.js`
