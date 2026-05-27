// ===================================================================
// LEVEL 02 — PRACTICE
// Run:  node 02-properties-and-descriptors/practice.js
// ===================================================================

"use strict";

// -------------------------------------------------------------------
// Q1. Read both keys below using BRACKET notation
//     (one has a dash, one comes from a variable).
// -------------------------------------------------------------------
const profile = { "first-name": "Sam", country: "India" };
const dynamicKey = "country";
// TODO: log profile's first-name and the value at dynamicKey
// console.log("Q1:", ..., ...);

// -------------------------------------------------------------------
// Q2. Add a READ-ONLY `version` property (value "1.0.0") to settings,
//     then try to change it and show it did not change.
// -------------------------------------------------------------------
const settings = {};
// TODO: Object.defineProperty(...)
// settings.version = "2.0.0"; // should be blocked
// console.log("Q2:", settings.version); // "1.0.0"

// -------------------------------------------------------------------
// Q3. Add a NON-ENUMERABLE property `internalId` and prove it does
//     not appear in Object.keys().
// -------------------------------------------------------------------
const item = { label: "Widget" };
// TODO: Object.defineProperty(...)
// console.log("Q3:", Object.keys(item)); // ['label']

// -------------------------------------------------------------------
// Q4. Build a `temperature` object: store celsius, expose a
//     `fahrenheit` getter AND setter (F = C * 9/5 + 32).
// -------------------------------------------------------------------
const temperature = {
  celsius: 25,
  // TODO: get fahrenheit() { ... }
  // TODO: set fahrenheit(f) { ... }
};
// console.log("Q4 get:", temperature.fahrenheit); // 77
// temperature.fahrenheit = 212;
// console.log("Q4 set:", temperature.celsius); // 100

// -------------------------------------------------------------------
// Q5. Write keyExists(obj, key) that returns true even when the
//     value is `undefined`. (Hint: don't compare to undefined.)
// -------------------------------------------------------------------
function keyExists(obj, k) {
  // TODO
}
// console.log("Q5:", keyExists({ a: undefined }, "a")); // true
// console.log("Q5:", keyExists({ a: 1 }, "z")); // false

// -------------------------------------------------------------------
// Q6. Safely read response.data.user.email using optional chaining.
//     It should NOT throw for the empty response.
// -------------------------------------------------------------------
const emptyResponse = {};
// TODO: const email = ...
// console.log("Q6:", email); // undefined
