// ===================================================================
// LEVEL 01 — PRACTICE
// Fill in the TODOs. Run:  node 01-object-creation-and-memory/practice.js
// Check yourself against solutions.js ONLY after you try.
// ===================================================================

// -------------------------------------------------------------------
// Q1. Create a `book` object literal with title, author, and year.
// -------------------------------------------------------------------
const book = {}; // TODO
console.log("Q1:", book);

// -------------------------------------------------------------------
// Q2. Build a `point` object from these variables using SHORTHAND.
// -------------------------------------------------------------------
const x = 5;
const y = 10;
const point = {}; // TODO: should be { x: 5, y: 10 }
console.log("Q2:", point);

// -------------------------------------------------------------------
// Q3. Use a COMPUTED KEY to produce { level_1: true }.
//     The `1` must come from the variable below.
// -------------------------------------------------------------------
const n = 1;
const flags = {}; // TODO
console.log("Q3:", flags);

// -------------------------------------------------------------------
// Q4. Write a constructor function Movie(title, year),
//     then create two movies with `new`.
// -------------------------------------------------------------------
// TODO: function Movie(title, year) { ... }
// const m1 = ...
// const m2 = ...
// console.log("Q4:", m1, m2);

// -------------------------------------------------------------------
// Q5. Use Object.create() so `cat` inherits speak() from `creature`.
// -------------------------------------------------------------------
const creature = {
  speak() {
    return `${this.name} makes a sound`;
  },
};
const cat = {}; // TODO: use Object.create(creature), then set cat.name
// console.log("Q5:", cat.speak());

// -------------------------------------------------------------------
// Q6. Write a factory createBankAccount(balance) with a PRIVATE balance.
//     It returns { deposit(amount), getBalance() }.
// -------------------------------------------------------------------
// TODO
// const acc = createBankAccount(100);
// acc.deposit(50);
// console.log("Q6:", acc.getBalance()); // 150
// console.log("Q6 private?:", acc.balance); // undefined

// -------------------------------------------------------------------
// Q7. Predict, then verify: copy by reference vs by spread.
// -------------------------------------------------------------------
const original = { count: 1 };
const aliased = original; // TODO: change this line so it becomes an INDEPENDENT copy
aliased.count = 999;
console.log("Q7 original.count (should stay 1 once fixed):", original.count);
