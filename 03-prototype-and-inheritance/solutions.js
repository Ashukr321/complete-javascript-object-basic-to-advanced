// ===================================================================
// LEVEL 03 — SOLUTIONS
// Run:  node 03-prototype-and-inheritance/solutions.js
// ===================================================================

// Q1. Three-level Object.create chain
const base = {
  getType() {
    return "I am a " + this.type;
  },
};
const middle = Object.create(base);
const leaf = Object.create(middle);
leaf.type = "leaf";
console.log("Q1:", leaf.getType()); // I am a leaf

// Q2. Shared method on the prototype
function Person(name) {
  this.name = name;
}
Person.prototype.speak = function () {
  return `${this.name} speaks`;
};
const p1 = new Person("Ana");
const p2 = new Person("Ben");
console.log("Q2:", p1.speak(), "|", p2.speak());

// Q3. Instances link to the constructor's prototype
console.log("Q3:", p1.__proto__ === Person.prototype); // true

// Q4. ES6 class inheritance with super
class Vehicle {
  constructor(speed) {
    this.speed = speed;
  }
}
class Bike extends Vehicle {
  constructor(speed) {
    super(speed);
  }
}
const b = new Bike(20);
console.log("Q4:", b.speed); // 20

// Q5. instanceof walks the chain
console.log("Q5:", b instanceof Vehicle, b instanceof Object); // true true

// Q6. Same inheritance without `class`
function VehicleFn(speed) {
  this.speed = speed;
}
function BikeFn(speed) {
  VehicleFn.call(this, speed); // borrow parent constructor
}
BikeFn.prototype = Object.create(VehicleFn.prototype);
BikeFn.prototype.constructor = BikeFn;
const manualBike = new BikeFn(15);
console.log("Q6:", manualBike instanceof VehicleFn, manualBike.speed); // true 15
