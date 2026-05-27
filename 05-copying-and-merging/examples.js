// ===================================================================
// LEVEL 05 — Copying & Merging Objects
// Run me:  node 05-copying-and-merging/examples.js   (Node 17+)
// ===================================================================

// -------------------------------------------------------------------
// 5.1 SHALLOW COPY — duplicates the top level only
// -------------------------------------------------------------------

const original = { a: 1, nested: { b: 2 } };

// Two common ways to shallow copy:
const copy1 = { ...original }; // spread
const copy2 = Object.assign({}, original); // Object.assign into a fresh {}

// Top-level primitive: changing the copy does NOT touch the original
copy1.a = 99;
console.log("shallow primitive — original.a:", original.a); // 1 (safe)

// Nested object: still SHARED between original and copy!
copy1.nested.b = 99;
console.log("shallow nested — original.nested.b:", original.nested.b); // 99 (changed!)
console.log("copy2 sees it too:", copy2.nested.b); // 99

// -------------------------------------------------------------------
// 5.2 DEEP COPY — fully independent, nested objects included
// -------------------------------------------------------------------

const source = { a: 1, nested: { b: 2 } };

// structuredClone: the modern, native deep copy (Node 17+)
const deep = structuredClone(source);
deep.nested.b = 999;
console.log("deep clone — source.nested.b:", source.nested.b); // 2 (safe!)

// JSON trick: easy but LOSSY — watch what disappears
const jsonClone = JSON.parse(
  JSON.stringify({
    fn: () => "hi", // LOST (functions dropped)
    when: new Date(), // becomes a string, not a Date
    nothing: undefined, // LOST (key dropped)
    keep: 5,
  })
);
console.log("JSON clone keeps only:", jsonClone); // { when: '...', keep: 5 }

// -------------------------------------------------------------------
// 5.3 MERGING — combine objects, right side wins on conflicts
// -------------------------------------------------------------------

const defaults = { theme: "light", lang: "en", timeout: 30 };
const userPrefs = { theme: "dark", notifications: true };

// Spread merge into a NEW object (originals untouched)
const config = { ...defaults, ...userPrefs };
console.log("merged:", config);
// { theme: 'dark', lang: 'en', timeout: 30, notifications: true }

// WARNING: Object.assign with defaults as target MUTATES defaults
const target = { ...defaults }; // copy first to stay safe
Object.assign(target, userPrefs);
console.log("safe Object.assign target:", target.theme); // dark
console.log("defaults still intact:", defaults.theme); // light

// -------------------------------------------------------------------
// BONUS — a hand-written deep clone (no library)
// -------------------------------------------------------------------
function deepClone(value) {
  // primitives and null are returned as-is
  if (value === null || typeof value !== "object") return value;
  // arrays: clone each element
  if (Array.isArray(value)) return value.map(deepClone);
  // plain objects: clone each entry recursively
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [k, deepClone(v)])
  );
}

const tree = { x: 1, child: { y: 2, list: [{ z: 3 }] } };
const cloned = deepClone(tree);
cloned.child.list[0].z = 100;
console.log("hand-written deepClone — original z:", tree.child.list[0].z); // 3 (safe)
