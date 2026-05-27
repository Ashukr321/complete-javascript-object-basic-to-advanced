// ===================================================================
// LEVEL 06 — PRACTICE
// Run:  node 06-iterating-objects/practice.js
// ===================================================================

const scores = { math: 90, science: 85, history: 70 };

// -------------------------------------------------------------------
// Q1. Loop `scores` with for...in, guarding with Object.hasOwn.
// -------------------------------------------------------------------
// TODO

// -------------------------------------------------------------------
// Q2. Print all values with Object.values().
// -------------------------------------------------------------------
// TODO: console.log("Q2:", ...);

// -------------------------------------------------------------------
// Q3. Use Object.entries() + for...of to print "subject = score".
// -------------------------------------------------------------------
// TODO

// -------------------------------------------------------------------
// Q4. Show that for...of on `scores` (a plain object) throws.
//     Catch the error and log its type.
// -------------------------------------------------------------------
// TODO

// -------------------------------------------------------------------
// Q5. Sum all the numeric values of `scores`.
// -------------------------------------------------------------------
// TODO: console.log("Q5:", total); // 245

// -------------------------------------------------------------------
// Q6. Keep only subjects scored >= 85 (entries + filter + fromEntries).
// -------------------------------------------------------------------
// TODO: console.log("Q6:", passed); // { math: 90, science: 85 }

// -------------------------------------------------------------------
// Q7. Add a non-enumerable property `_secret` to `scores`, then list
//     it with getOwnPropertyNames (but NOT with Object.keys).
// -------------------------------------------------------------------
// TODO
// console.log("Q7 keys:", Object.keys(scores));            // no _secret
// console.log("Q7 names:", Object.getOwnPropertyNames(scores)); // has _secret
