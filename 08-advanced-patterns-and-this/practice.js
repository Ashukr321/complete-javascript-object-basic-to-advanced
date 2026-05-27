// ===================================================================
// LEVEL 08 — PRACTICE
// Run:  node 08-advanced-patterns-and-this/practice.js
// ===================================================================

// -------------------------------------------------------------------
// Q1. Add a `regular()` method that returns this.value, and an
//     `arrow` property that shows it does NOT see this.value.
// -------------------------------------------------------------------
const widget = {
  value: 42,
  // TODO: regular() { ... }
  // TODO: arrow: () => { ... }
};
// console.log("Q1:", widget.regular());

// -------------------------------------------------------------------
// Q2. Given describe(), call it with call, apply, and bind so `this`
//     is { species: "Cat" }.
// -------------------------------------------------------------------
function describe(prefix) {
  return `${prefix} ${this.species}`;
}
// TODO: console.log("Q2 call:", ...);
// TODO: console.log("Q2 apply:", ...);
// TODO: console.log("Q2 bind:", ...);

// -------------------------------------------------------------------
// Q3. Build a Proxy `dict` whose get trap returns "N/A" for any
//     missing key.
// -------------------------------------------------------------------
// TODO
// console.log("Q3:", dict.anything); // "N/A"

// -------------------------------------------------------------------
// Q4. Build a Proxy whose set trap THROWS unless the value is a string.
// -------------------------------------------------------------------
// TODO
// try { strict.num = 5; } catch (e) { console.log("Q4:", e.message); }

// -------------------------------------------------------------------
// Q5. Implement class Counter with a PRIVATE count via WeakMap.
//     Methods: increment(), value().
// -------------------------------------------------------------------
// TODO
// const c = new Counter();
// c.increment(); c.increment();
// console.log("Q5:", c.value()); // 2

// -------------------------------------------------------------------
// Q6. Show what JSON.stringify drops: function, undefined, symbol.
// -------------------------------------------------------------------
const obj = { fn: () => {}, u: undefined, s: Symbol("x"), keep: 1 };
// TODO: console.log("Q6:", JSON.stringify(obj)); // {"keep":1}

// -------------------------------------------------------------------
// Q7. Double every value of `nums` using entries + map + fromEntries.
// -------------------------------------------------------------------
const nums = { a: 1, b: 2, c: 3 };
// TODO: console.log("Q7:", doubled); // { a: 2, b: 4, c: 6 }
