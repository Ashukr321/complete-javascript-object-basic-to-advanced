// ===================================================================
// LEVEL 01 — SOLUTIONS
// Run:  node 01-object-creation-and-memory/solutions.js
// ===================================================================

// Q1. Object literal
const book = { title: "Atomic Habits", author: "James Clear", year: 2018 };
console.log("Q1:", book);

// Q2. Shorthand property names
const x = 5;
const y = 10;
const point = { x, y };
console.log("Q2:", point);

// Q3. Computed key
const n = 1;
const flags = { [`level_${n}`]: true };
console.log("Q3:", flags);

// Q4. Constructor function
function Movie(title, year) {
  this.title = title;
  this.year = year;
}
const m1 = new Movie("Inception", 2010);
const m2 = new Movie("Interstellar", 2014);
console.log("Q4:", m1, m2);

// Q5. Object.create
const creature = {
  speak() {
    return `${this.name} makes a sound`;
  },
};
const cat = Object.create(creature);
cat.name = "Whiskers";
console.log("Q5:", cat.speak());

// Q6. Factory with private state (closure)
function createBankAccount(balance) {
  return {
    deposit(amount) {
      balance += amount;
    },
    getBalance() {
      return balance;
    },
  };
}
const acc = createBankAccount(100);
acc.deposit(50);
console.log("Q6:", acc.getBalance()); // 150
console.log("Q6 private?:", acc.balance); // undefined

// Q7. Independent copy via spread
const original = { count: 1 };
const copy = { ...original }; // NEW object, not a shared reference
copy.count = 999;
console.log("Q7 original.count:", original.count); // 1
