// ===================================================================
// LEVEL 08 — Advanced Patterns & `this`
// Run me:  node 08-advanced-patterns-and-this/examples.js
// ===================================================================

// -------------------------------------------------------------------
// 8.1 THE 4 RULES OF `this`
// -------------------------------------------------------------------

const counter = {
  count: 10,
  // Rule 1 (implicit): `this` is the object left of the dot
  regular() {
    return this.count;
  },
  // Rule 4 (arrow): `this` is inherited from the ENCLOSING scope, not `counter`
  arrow: () => {
    return typeof this; // at module top-level `this` is {} / undefined, not counter
  },
};
console.log("implicit this:", counter.regular()); // 10
console.log("arrow this is NOT counter:", counter.arrow()); // 'object' (module.exports), not 10

// Rule 2 (explicit) + Rule 3 (new) shown below.

// -------------------------------------------------------------------
// 8.2 call / apply / bind — set `this` explicitly
// -------------------------------------------------------------------

function greet(greeting) {
  return `${greeting}, ${this.name}`;
}

// call: pass args one by one
console.log("call:", greet.call({ name: "Alice" }, "Hello")); // Hello, Alice
// apply: pass args as an array
console.log("apply:", greet.apply({ name: "Bob" }, ["Hi"])); // Hi, Bob
// bind: returns a NEW function with `this` permanently fixed
const boundGreet = greet.bind({ name: "Cam" });
console.log("bind:", boundGreet("Hey")); // Hey, Cam

// -------------------------------------------------------------------
// 8.3 PROXY & REFLECT — intercept get/set
// -------------------------------------------------------------------

const scores = new Proxy(
  {},
  {
    // get trap: return a friendly message for missing keys
    get(target, prop) {
      return prop in target ? target[prop] : `Property '${String(prop)}' not found`;
    },
    // set trap: validate before writing
    set(target, prop, value) {
      if (typeof value !== "number") throw new TypeError("Numbers only!");
      target[prop] = value;
      return true; // signal success
    },
  }
);

scores.alice = 95;
console.log("proxy get existing:", scores.alice); // 95
console.log("proxy get missing:", scores.charlie); // Property 'charlie' not found
try {
  scores.bob = "nope";
} catch (e) {
  console.log("proxy set rejected:", e.message); // Numbers only!
}

// -------------------------------------------------------------------
// 8.4 WeakMap — truly private per-instance data
// -------------------------------------------------------------------

// keyed by the instance, so the data dies when the instance is GC'd
const _balance = new WeakMap();
class Account {
  constructor(initial) {
    _balance.set(this, initial);
  }
  deposit(amount) {
    _balance.set(this, _balance.get(this) + amount);
  }
  getBalance() {
    return _balance.get(this);
  }
}
const acc = new Account(100);
acc.deposit(50);
console.log("weakmap balance:", acc.getBalance()); // 150
console.log("weakmap is private:", acc._balance); // undefined

// -------------------------------------------------------------------
// 8.5 JSON.stringify gotchas
// -------------------------------------------------------------------

const tricky = JSON.stringify({
  fn: () => "x", // dropped
  sym: Symbol("s"), // dropped
  undef: undefined, // dropped
  nan: NaN, // null
  inf: Infinity, // null
  when: new Date(0), // ISO string
  keep: 1,
});
console.log("stringify gotchas:", tricky);
// {"nan":null,"inf":null,"when":"1970-01-01T00:00:00.000Z","keep":1}

// circular references throw
const a = {};
a.self = a;
try {
  JSON.stringify(a);
} catch (e) {
  console.log("circular throws:", e.constructor.name); // TypeError
}

// -------------------------------------------------------------------
// 8.6 TRANSFORM — entries + map + fromEntries
// -------------------------------------------------------------------

const prices = { apple: 1.5, banana: 0.5 };
const doubled = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 2])
);
console.log("transformed:", doubled); // { apple: 3, banana: 1 }
