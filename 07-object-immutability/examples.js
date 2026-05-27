// ===================================================================
// LEVEL 07 — Object Immutability
// Run me:  node 07-object-immutability/examples.js
// ===================================================================

"use strict"; // makes illegal writes THROW so we can see them

// -------------------------------------------------------------------
// 7.1 Object.freeze() — no add, no delete, no modify (shallow)
// -------------------------------------------------------------------

const obj = { x: 1, nested: { y: 2 } };
Object.freeze(obj);

// Each of these is blocked; in strict mode they throw, so we guard them
try {
  obj.x = 99;
} catch (e) {
  console.log("freeze blocks modify:", e.constructor.name);
}
try {
  obj.z = 0;
} catch (e) {
  console.log("freeze blocks add:", e.constructor.name);
}
try {
  delete obj.x;
} catch (e) {
  console.log("freeze blocks delete:", e.constructor.name);
}

console.log("x stayed:", obj.x); // 1

// SHALLOW: the nested object is a different object and was NOT frozen
obj.nested.y = 99;
console.log("shallow gap — nested.y:", obj.nested.y); // 99 (mutated!)

// -------------------------------------------------------------------
// deepFreeze — recursively freeze every nested object
// -------------------------------------------------------------------
function deepFreeze(o) {
  for (const name of Object.getOwnPropertyNames(o)) {
    const value = o[name];
    // recurse into nested objects before freezing this level
    if (value && typeof value === "object") deepFreeze(value);
  }
  return Object.freeze(o);
}

const deep = deepFreeze({ a: 1, child: { b: 2 } });
try {
  deep.child.b = 999;
} catch (e) {
  console.log("deepFreeze blocks nested:", e.constructor.name);
}
console.log("deep nested stayed:", deep.child.b); // 2

// -------------------------------------------------------------------
// 7.2 const vs Object.freeze() — they guard DIFFERENT things
// -------------------------------------------------------------------

const a = { v: 1 };
a.v = 2; // allowed — const only blocks REBINDING, not mutation
console.log("const allows mutation:", a.v); // 2
// a = {}; // would throw: Assignment to constant variable

// -------------------------------------------------------------------
// 7.3 Object.seal() — values can change, but keys can't be added/removed
// -------------------------------------------------------------------

const sealed = Object.seal({ name: "Box" });
sealed.name = "Crate"; // allowed (modify)
try {
  sealed.color = "red"; // blocked (add)
} catch (e) {
  console.log("seal blocks add:", e.constructor.name);
}
console.log("sealed value changed:", sealed.name); // Crate

// -------------------------------------------------------------------
// 7.4 Checking immutability state
// -------------------------------------------------------------------
console.log("isFrozen(obj):", Object.isFrozen(obj)); // true
console.log("isSealed(sealed):", Object.isSealed(sealed)); // true
