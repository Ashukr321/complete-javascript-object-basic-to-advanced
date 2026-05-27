// ===================================================================
// LEVEL 06 — Iterating Objects
// Run me:  node 06-iterating-objects/examples.js
// ===================================================================

// -------------------------------------------------------------------
// 6.1 THE FOUR MAIN WAYS TO ITERATE
// -------------------------------------------------------------------

const obj = { a: 1, b: 2, c: 3 };

// 1) for...in — includes INHERITED enumerable keys, so guard with hasOwn
for (const key in obj) {
  if (Object.hasOwn(obj, key)) {
    console.log("for...in:", key, obj[key]);
  }
}

// 2) Object.keys() — own enumerable keys
console.log("keys:", Object.keys(obj)); // ['a','b','c']

// 3) Object.values() — own enumerable values
console.log("values:", Object.values(obj)); // [1,2,3]

// 4) Object.entries() — [key, value] pairs, perfect with for...of
for (const [key, val] of Object.entries(obj)) {
  console.log("entries:", `${key} = ${val}`);
}

// -------------------------------------------------------------------
// 6.2 for...of does NOT work on a plain object (it isn't iterable)
// -------------------------------------------------------------------
try {
  // This throws — a plain {} has no [Symbol.iterator]
  for (const v of obj) console.log(v);
} catch (e) {
  console.log("for...of on {} throws:", e.constructor.name); // TypeError
}

// -------------------------------------------------------------------
// 6.3 ADVANCED — getOwnPropertyNames, symbols, Reflect.ownKeys
// -------------------------------------------------------------------

const sym = Symbol("id");
const rich = { a: 1, [sym]: 99 };
// non-enumerable property: hidden from keys()/for...in
Object.defineProperty(rich, "hidden", { value: 42, enumerable: false });

console.log("keys (enumerable only):", Object.keys(rich)); // ['a']
console.log("getOwnPropertyNames (+hidden):", Object.getOwnPropertyNames(rich)); // ['a','hidden']
console.log("getOwnPropertySymbols:", Object.getOwnPropertySymbols(rich)); // [Symbol(id)]
console.log("Reflect.ownKeys (everything):", Reflect.ownKeys(rich)); // ['a','hidden',Symbol(id)]

// -------------------------------------------------------------------
// 6.4 TRANSFORM PATTERN — filter an object via entries + fromEntries
// -------------------------------------------------------------------

const prices = { apple: 1.5, banana: 0.5, cherry: 3.0 };
// keep only entries whose price is under 2
const cheap = Object.fromEntries(
  Object.entries(prices).filter(([, price]) => price < 2)
);
console.log("filtered object:", cheap); // { apple: 1.5, banana: 0.5 }

// sum all numeric values
const total = Object.values(prices).reduce((sum, p) => sum + p, 0);
console.log("sum of values:", total); // 5
