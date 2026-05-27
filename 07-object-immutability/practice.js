// ===================================================================
// LEVEL 07 — PRACTICE
// Run:  node 07-object-immutability/practice.js
// ===================================================================

"use strict";

// -------------------------------------------------------------------
// Q1. Freeze `user`, then try to change name, add age, delete name.
//     Wrap each in try/catch and show the value never changes.
// -------------------------------------------------------------------
const user = { name: "Ravi" };
// TODO: Object.freeze(user);
// TODO: attempts...
// console.log("Q1:", user);

// -------------------------------------------------------------------
// Q2. Show the shallow-freeze gap: freeze `data`, then mutate
//     data.profile.bio successfully.
// -------------------------------------------------------------------
const data = { id: 1, profile: { bio: "hi" } };
// TODO

// -------------------------------------------------------------------
// Q3. Write deepFreeze(obj) and prove data.profile.bio can no longer
//     be changed.
// -------------------------------------------------------------------
function deepFreeze(o) {
  // TODO
}
// TODO

// -------------------------------------------------------------------
// Q4. Show const blocks rebinding but allows mutation.
//     (Mutate a property; leave the rebind as a comment explaining it throws.)
// -------------------------------------------------------------------
const box = { items: 0 };
// TODO: box.items = 5; console.log(...)

// -------------------------------------------------------------------
// Q5. Seal an object; change an existing value (works) and try to add
//     a new key (blocked).
// -------------------------------------------------------------------
// TODO

// -------------------------------------------------------------------
// Q6. Use Object.isFrozen to confirm a frozen object reports true.
// -------------------------------------------------------------------
// TODO: console.log("Q6:", Object.isFrozen(user));
