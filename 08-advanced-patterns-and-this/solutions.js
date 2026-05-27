// ===================================================================
// LEVEL 08 — SOLUTIONS
// Run:  node 08-advanced-patterns-and-this/solutions.js
// ===================================================================

// Q1. Implicit vs arrow `this`
const widget = {
  value: 42,
  regular() {
    return this.value; // `this` is widget
  },
  arrow: () => {
    return this && this.value; // `this` is NOT widget -> undefined
  },
};
console.log("Q1 regular:", widget.regular()); // 42
console.log("Q1 arrow:", widget.arrow()); // undefined

// Q2. call / apply / bind
function describe(prefix) {
  return `${prefix} ${this.species}`;
}
const ctx = { species: "Cat" };
console.log("Q2 call:", describe.call(ctx, "A")); // A Cat
console.log("Q2 apply:", describe.apply(ctx, ["A"])); // A Cat
console.log("Q2 bind:", describe.bind(ctx)("A")); // A Cat

// Q3. Proxy get trap with default
const dict = new Proxy(
  {},
  {
    get(target, prop) {
      return prop in target ? target[prop] : "N/A";
    },
  }
);
console.log("Q3:", dict.anything); // N/A

// Q4. Proxy set trap with validation
const strict = new Proxy(
  {},
  {
    set(target, prop, value) {
      if (typeof value !== "string") throw new TypeError("Strings only!");
      target[prop] = value;
      return true;
    },
  }
);
try {
  strict.num = 5;
} catch (e) {
  console.log("Q4:", e.message); // Strings only!
}

// Q5. WeakMap-backed private state
const _count = new WeakMap();
class Counter {
  constructor() {
    _count.set(this, 0);
  }
  increment() {
    _count.set(this, _count.get(this) + 1);
  }
  value() {
    return _count.get(this);
  }
}
const c = new Counter();
c.increment();
c.increment();
console.log("Q5:", c.value()); // 2

// Q6. JSON.stringify drops fn / undefined / symbol
const obj = { fn: () => {}, u: undefined, s: Symbol("x"), keep: 1 };
console.log("Q6:", JSON.stringify(obj)); // {"keep":1}

// Q7. Transform with entries + map + fromEntries
const nums = { a: 1, b: 2, c: 3 };
const doubled = Object.fromEntries(
  Object.entries(nums).map(([k, v]) => [k, v * 2])
);
console.log("Q7:", doubled); // { a: 2, b: 4, c: 6 }
