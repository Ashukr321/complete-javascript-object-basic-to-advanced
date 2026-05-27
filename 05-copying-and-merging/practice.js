// ===================================================================
// LEVEL 05 — PRACTICE
// Run:  node 05-copying-and-merging/practice.js   (Node 17+)
// ===================================================================

// -------------------------------------------------------------------
// Q1. Shallow-copy `cart` two ways: spread and Object.assign.
// -------------------------------------------------------------------
const cart = { total: 100, owner: { name: "Sara" } };
// TODO: const copyA = ...; const copyB = ...;

// -------------------------------------------------------------------
// Q2. Show the shallow trap: mutate copyA.owner.name and log
//     cart.owner.name — it should ALSO change.
// -------------------------------------------------------------------
// TODO
// console.log("Q2:", cart.owner.name); // "Changed"

// -------------------------------------------------------------------
// Q3. Deep-copy `cart` with structuredClone, mutate the clone's
//     owner.name, and prove cart.owner.name is unchanged.
// -------------------------------------------------------------------
// TODO
// console.log("Q3:", cart.owner.name); // original value

// -------------------------------------------------------------------
// Q4. Run an object with a function through JSON.parse(JSON.stringify)
//     and show the function is gone.
// -------------------------------------------------------------------
const withFn = { keep: 1, action: () => "run" };
// TODO: const result = ...
// console.log("Q4 has action?:", "action" in result); // false

// -------------------------------------------------------------------
// Q5. Merge defaults + userPrefs (user wins) WITHOUT mutating defaults.
// -------------------------------------------------------------------
const defaults = { fontSize: 14, theme: "light" };
const userPrefs = { theme: "dark" };
// TODO: const settings = ...
// console.log("Q5:", settings); // { fontSize: 14, theme: 'dark' }
// console.log("Q5 defaults intact:", defaults.theme); // 'light'

// -------------------------------------------------------------------
// Q6. Write deepClone(obj) recursively (no library) and prove a
//     nested change does not affect the original.
// -------------------------------------------------------------------
function deepClone(value) {
  // TODO
}
// const tree = { a: { b: 1 } };
// const c = deepClone(tree);
// c.a.b = 999;
// console.log("Q6:", tree.a.b); // 1
