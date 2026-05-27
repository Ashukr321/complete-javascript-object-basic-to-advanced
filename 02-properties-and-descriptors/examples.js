// ===================================================================
// LEVEL 02 — Properties & Descriptors
// Run me:  node 02-properties-and-descriptors/examples.js
// ===================================================================

"use strict"; // so non-writable violations THROW instead of failing silently

// -------------------------------------------------------------------
// 2.1 DOT vs BRACKET NOTATION
// -------------------------------------------------------------------

const obj = { name: "JS", "full-name": "JavaScript" };

// Dot notation: clean, but the key must be a valid identifier (no spaces/dashes)
console.log("dot:", obj.name); // JS

// Bracket notation: required for keys with special characters
console.log("bracket special char:", obj["full-name"]); // JavaScript

// Bracket notation: required when the key is stored in a variable
const key = "name";
console.log("bracket dynamic:", obj[key]); // JS

// -------------------------------------------------------------------
// 2.2 PROPERTY DESCRIPTORS
// -------------------------------------------------------------------

const config = {};

// Define a property and lock it down
Object.defineProperty(config, "PI", {
  value: 3.14159,
  writable: false, // cannot reassign
  enumerable: true, // shows in Object.keys()
  configurable: false, // cannot delete or redefine
});

// Read the hidden descriptor back
console.log("descriptor:", Object.getOwnPropertyDescriptor(config, "PI"));

// Trying to change a non-writable prop throws in strict mode
try {
  config.PI = 99;
} catch (e) {
  console.log("write blocked:", e.constructor.name); // TypeError
}

// -------------------------------------------------------------------
// enumerable: false hides a property from enumeration
// -------------------------------------------------------------------
const record = { visible: 1 };
Object.defineProperty(record, "secret", { value: 42, enumerable: false });
console.log("Object.keys hides non-enumerable:", Object.keys(record)); // ['visible']

// -------------------------------------------------------------------
// 2.3 GETTERS & SETTERS — look like a property, run like a function
// -------------------------------------------------------------------

const user = {
  _firstName: "John",
  _lastName: "Doe",
  // getter: computed on read, called WITHOUT parentheses
  get fullName() {
    return `${this._firstName} ${this._lastName}`;
  },
  // setter: runs on assignment, receives the assigned value
  set fullName(val) {
    [this._firstName, this._lastName] = val.split(" ");
  },
};

console.log("getter:", user.fullName); // John Doe
user.fullName = "Jane Smith"; // triggers the setter
console.log("after setter, _firstName:", user._firstName); // Jane

// -------------------------------------------------------------------
// 2.4 CHECKING PROPERTY EXISTENCE
// -------------------------------------------------------------------

const data = { a: 1, b: undefined };

// `in` — true for own OR inherited keys
console.log("'a' in data:", "a" in data); // true
// hasOwnProperty — own keys only
console.log("hasOwnProperty('a'):", data.hasOwnProperty("a")); // true

// The truthy/undefined check is a BUG when the value is genuinely undefined
console.log("data.b !== undefined:", data.b !== undefined); // false (but b DOES exist!)
console.log("'b' in data:", "b" in data); // true (correct way)

// Optional chaining: safely walk a path that might not exist
console.log("optional chaining:", data?.c?.d); // undefined (no crash)
