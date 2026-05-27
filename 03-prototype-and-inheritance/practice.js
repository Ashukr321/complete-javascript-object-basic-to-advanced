// ===================================================================
// LEVEL 03 — PRACTICE
// Run:  node 03-prototype-and-inheritance/practice.js
// ===================================================================

// -------------------------------------------------------------------
// Q1. Build a 3-level chain with Object.create where the TOP object
//     has a method getType(). Call it from the bottom object.
// -------------------------------------------------------------------
const base = {
  getType() {
    return "I am a " + this.type;
  },
};
// TODO: const middle = Object.create(base);
// TODO: const leaf = Object.create(middle); leaf.type = "leaf";
// console.log("Q1:", leaf.getType()); // "I am a leaf"

// -------------------------------------------------------------------
// Q2. Add speak() to Person.prototype so ALL instances share it.
// -------------------------------------------------------------------
function Person(name) {
  this.name = name;
}
// TODO: Person.prototype.speak = function () { ... }
// const p1 = new Person("Ana");
// const p2 = new Person("Ben");
// console.log("Q2:", p1.speak(), p2.speak());

// -------------------------------------------------------------------
// Q3. Prove p1.__proto__ === Person.prototype (true/false).
// -------------------------------------------------------------------
// TODO: console.log("Q3:", ...);

// -------------------------------------------------------------------
// Q4. Write class Vehicle (stores `speed`) and class Bike extends
//     Vehicle. Bike's constructor must call super(speed).
// -------------------------------------------------------------------
// TODO: class Vehicle { ... }
// TODO: class Bike extends Vehicle { ... }
// const b = new Bike(20);
// console.log("Q4:", b.speed); // 20

// -------------------------------------------------------------------
// Q5. Show b instanceof Vehicle AND b instanceof Object.
// -------------------------------------------------------------------
// TODO: console.log("Q5:", b instanceof Vehicle, b instanceof Object);

// -------------------------------------------------------------------
// Q6. Re-create Bike extends Vehicle WITHOUT the class keyword,
//     using Vehicle.call + Object.create.
// -------------------------------------------------------------------
// TODO
// console.log("Q6:", manualBike instanceof Vehicle); // true
