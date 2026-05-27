// ===================================================================
// LEVEL 01 — Object Creation & Memory
// Run me:  node 01-object-creation-and-memory/examples.js
// ===================================================================

// -------------------------------------------------------------------
// 1.1 OBJECT LITERAL — the simplest, most common way
// -------------------------------------------------------------------

// A basic literal: key: value pairs inside { }
const person = { name: "Alice", age: 25 };
console.log("literal:", person);

// Shorthand (ES6): when the variable name matches the key, write it once
const name = "Bob";
const age = 30;
const user = { name, age }; // same as { name: name, age: age }
console.log("shorthand:", user);

// Computed keys: build the key name dynamically using [ ]
const key = "score";
const game = { [key]: 100, [`${key}_max`]: 200 };
console.log("computed keys:", game); // { score: 100, score_max: 200 }

// -------------------------------------------------------------------
// 1.2 CONSTRUCTOR FUNCTION — a blueprint for many similar objects
// -------------------------------------------------------------------

// `this` refers to the new object being created
function Car(make, model) {
  this.make = make;
  this.model = model;
  this.drive = function () {
    return `${this.make} is driving`;
  };
}

// `new` does 4 things: 1) makes {}  2) links its prototype
// 3) binds `this` to it  4) returns it automatically
const c1 = new Car("Toyota", "Corolla");
console.log("constructor:", c1.drive()); // Toyota is driving
console.log("instanceof Car:", c1 instanceof Car); // true

// -------------------------------------------------------------------
// 1.3 Object.create() — create an object with an explicit prototype
// -------------------------------------------------------------------

// `animal` will act as the prototype (the fallback lookup) for others
const animal = {
  speak() {
    return `${this.name} says ${this.sound}`;
  },
};

// `dog` has no speak() of its own — it inherits it from `animal`
const dog = Object.create(animal);
dog.name = "Rex";
dog.sound = "Woof";
console.log("Object.create:", dog.speak()); // Rex says Woof

// Object.create(null) makes a "pure" map with NO inherited methods
const clean = Object.create(null);
clean.key = "value";
console.log("null-proto has toString?", clean.toString === undefined); // true

// -------------------------------------------------------------------
// 1.4 FACTORY FUNCTION — returns an object, enables PRIVATE data
// -------------------------------------------------------------------

// `count` lives in a closure — it cannot be touched from outside
function createCounter(start = 0) {
  let count = start; // private!
  return {
    increment() {
      count++;
    },
    decrement() {
      count--;
    },
    value() {
      return count;
    },
  };
}

const counter = createCounter(10);
counter.increment();
counter.increment();
console.log("factory value:", counter.value()); // 12
console.log("factory private count:", counter.count); // undefined (truly hidden)

// -------------------------------------------------------------------
// 1.5 MEMORY — objects are copied by REFERENCE, not by value
// -------------------------------------------------------------------

// `b` does not get a copy — it points to the SAME object as `a`
let a = { x: 1 };
let b = a;
b.x = 99;
console.log("reference share — a.x:", a.x); // 99 (a changed too!)

// Fix: a shallow copy with spread makes a brand-new object
let copy = { ...a };
copy.x = 0;
console.log("after spread copy — a.x:", a.x); // still 99 (independent)
