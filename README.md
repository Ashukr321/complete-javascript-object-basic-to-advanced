# JavaScript Objects — Zero to Advanced 🚀

A hands-on learning + practice repository for mastering **JavaScript Objects**, built for
**absolute beginners** who want to grow into **interview-ready, advanced** developers.

Every concept comes with:

- 📖 **Notes** — plain-English explanation of the "what" and "why"
- 💡 **Annotated examples** — runnable `.js` files with a comment **above every block** explaining it
- 🌍 **Real-world examples** — actual API-response shapes (users, products, orders, paginated lists)
- ✍️ **Practice questions** — exercises you solve yourself
- ✅ **Solutions** — check your work after you try

---

## 🎯 Who is this for?

| You are... | This repo helps you... |
| --- | --- |
| Brand new to JS | Understand what an object is and how to create one |
| Comfortable with basics | Master destructuring, copying, and iteration |
| Preparing for interviews | Answer prototype, `this`, immutability & Proxy questions |
| Building real apps | Safely handle API responses without mutation bugs |

No prior object knowledge required. You only need to know basic variables (`let`/`const`) and `console.log`.

---

## 🧭 The Learning Path (follow in order)

Each level builds on the previous one. Start at Level 1 even if you "kind of know it" — the
practice questions get hard fast.

| Level | Topic | Difficulty | What you'll learn |
| --- | --- | --- | --- |
| [01](./01-object-creation-and-memory/) | Object Creation & Memory | 🟢 Beginner | Literals, constructors, `Object.create`, factories, stack vs heap |
| [02](./02-properties-and-descriptors/) | Properties & Descriptors | 🟢 Beginner | Dot vs bracket, descriptors, getters/setters, checking existence |
| [03](./03-prototype-and-inheritance/) | Prototype & Inheritance | 🟡 Intermediate | Prototype chain, `__proto__`, ES6 classes, `instanceof` |
| [04](./04-object-destructuring/) | Object Destructuring | 🟡 Intermediate | Every way to destructure — **with real API responses** |
| [05](./05-copying-and-merging/) | Copying & Merging | 🟡 Intermediate | Shallow vs deep copy, spread, `structuredClone` |
| [06](./06-iterating-objects/) | Iterating Objects | 🟡 Intermediate | `for...in`, `Object.keys/values/entries`, symbols |
| [07](./07-object-immutability/) | Object Immutability | 🔴 Advanced | `freeze`, `seal`, `preventExtensions`, deep freeze |
| [08](./08-advanced-patterns-and-this/) | Advanced Patterns & `this` | 🔴 Advanced | `this` rules, `call/apply/bind`, Proxy, WeakMap |

---

## 🛠️ How to use this repo effectively

### 1. Install (only needs Node.js — no dependencies)

```bash
node --version   # need v17+ for structuredClone in Level 5
```

That's it. There is **nothing to `npm install`** — every file runs on plain Node.

### 2. For each level, work in this exact order

```
Step 1  →  Read   <level>/README.md        (learn the concept)
Step 2  →  Run    <level>/examples.js       (see it work, read the comments)
Step 3  →  Open   <level>/practice.js       (solve the TODOs yourself)
Step 4  →  Check  <level>/solutions.js      (only AFTER you try!)
```

### 3. Run any file

```bash
node 01-object-creation-and-memory/examples.js
node 01-object-creation-and-memory/practice.js
```

Or use the shortcut scripts in `package.json`:

```bash
npm run l1        # runs Level 1 examples
npm run l1:test   # runs Level 1 practice (your answers)
```

### 4. The golden rule of practice 🏆

> **Try first, struggle a little, _then_ peek.** The struggle is where the learning happens.
> Type the code by hand — do not copy/paste. Muscle memory matters.

---

## 🌍 Real-world flavor

Wherever it helps, examples use the kind of data you actually meet at work — JSON that looks
like it came back from a `fetch()` call:

```js
// A typical REST API response for GET /api/users/42
const apiResponse = {
  status: 200,
  data: {
    user: {
      id: 42,
      name: "Aisha Khan",
      email: "aisha@example.com",
      address: { city: "Bengaluru", country: "India" },
      roles: ["admin", "editor"],
    },
  },
  meta: { requestId: "req_8h2k", cached: false },
};
```

Level 4 (Destructuring) is built almost entirely around responses like this — because pulling
clean values out of a messy API payload is the #1 thing you'll do in real code.

---

## 📁 Repo structure

```
.
├── README.md                       ← you are here
├── package.json                    ← run-shortcut scripts (no deps)
├── 01-object-creation-and-memory/
│   ├── README.md                   ← notes + practice questions
│   ├── examples.js                 ← annotated, runnable
│   ├── practice.js                 ← your TODOs
│   └── solutions.js                ← answers
├── 02-properties-and-descriptors/
│   └── ... (same 4 files)
└── ... (levels 03–08)
```

---

## ✅ Progress checklist

Copy this into an issue or a sticky note and tick as you go:

- [ ] Level 1 — Object Creation & Memory
- [ ] Level 2 — Properties & Descriptors
- [ ] Level 3 — Prototype & Inheritance
- [ ] Level 4 — Object Destructuring
- [ ] Level 5 — Copying & Merging
- [ ] Level 6 — Iterating Objects
- [ ] Level 7 — Object Immutability
- [ ] Level 8 — Advanced Patterns & `this`

When all 8 are ticked, you can confidently answer **any** "JavaScript objects" interview question.

Happy learning! 🎉
