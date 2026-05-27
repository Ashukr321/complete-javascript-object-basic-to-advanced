// ===================================================================
// LEVEL 05 — SOLUTIONS
// Run:  node 05-copying-and-merging/solutions.js   (Node 17+)
// ===================================================================

// Q1. Two shallow copies
const cart = { total: 100, owner: { name: "Sara" } };
const copyA = { ...cart };
const copyB = Object.assign({}, cart);
console.log("Q1:", copyA, copyB);

// Q2. Shallow trap — nested object is shared
copyA.owner.name = "Changed";
console.log("Q2:", cart.owner.name); // "Changed"

// reset for the next question
cart.owner.name = "Sara";

// Q3. Deep copy is independent
const deep = structuredClone(cart);
deep.owner.name = "Someone Else";
console.log("Q3:", cart.owner.name); // "Sara"

// Q4. JSON clone drops functions
const withFn = { keep: 1, action: () => "run" };
const result = JSON.parse(JSON.stringify(withFn));
console.log("Q4 has action?:", "action" in result); // false

// Q5. Non-mutating merge, user wins
const defaults = { fontSize: 14, theme: "light" };
const userPrefs = { theme: "dark" };
const settings = { ...defaults, ...userPrefs };
console.log("Q5:", settings); // { fontSize: 14, theme: 'dark' }
console.log("Q5 defaults intact:", defaults.theme); // 'light'

// Q6. Recursive deep clone
function deepClone(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(deepClone);
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [k, deepClone(v)])
  );
}
const tree = { a: { b: 1 } };
const c = deepClone(tree);
c.a.b = 999;
console.log("Q6:", tree.a.b); // 1
