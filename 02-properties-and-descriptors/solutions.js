// ===================================================================
// LEVEL 02 — SOLUTIONS
// Run:  node 02-properties-and-descriptors/solutions.js
// ===================================================================

"use strict";

// Q1. Bracket notation
const profile = { "first-name": "Sam", country: "India" };
const dynamicKey = "country";
console.log("Q1:", profile["first-name"], profile[dynamicKey]);

// Q2. Read-only property
const settings = {};
Object.defineProperty(settings, "version", {
  value: "1.0.0",
  writable: false,
  enumerable: true,
  configurable: false,
});
try {
  settings.version = "2.0.0";
} catch (e) {
  // strict mode throws; we swallow it to keep the demo running
}
console.log("Q2:", settings.version); // "1.0.0"

// Q3. Non-enumerable property
const item = { label: "Widget" };
Object.defineProperty(item, "internalId", { value: "abc123", enumerable: false });
console.log("Q3:", Object.keys(item)); // ['label']

// Q4. Getter + setter
const temperature = {
  celsius: 25,
  get fahrenheit() {
    return this.celsius * (9 / 5) + 32;
  },
  set fahrenheit(f) {
    this.celsius = (f - 32) * (5 / 9);
  },
};
console.log("Q4 get:", temperature.fahrenheit); // 77
temperature.fahrenheit = 212;
console.log("Q4 set:", temperature.celsius); // 100

// Q5. Existence check that survives undefined values
function keyExists(obj, k) {
  return k in obj; // or Object.prototype.hasOwnProperty.call(obj, k)
}
console.log("Q5:", keyExists({ a: undefined }, "a")); // true
console.log("Q5:", keyExists({ a: 1 }, "z")); // false

// Q6. Optional chaining
const emptyResponse = {};
const email = emptyResponse?.data?.user?.email;
console.log("Q6:", email); // undefined
