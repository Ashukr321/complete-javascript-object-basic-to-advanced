// ===================================================================
// LEVEL 03 — Prototype & Inheritance
// Run me:  node 03-prototype-and-inheritance/examples.js
// ===================================================================

// -------------------------------------------------------------------
// 3.1 THE PROTOTYPE CHAIN — property lookup walks UP the chain
// -------------------------------------------------------------------

const grandparent = {
  greet() {
    return "Hello!";
  },
};

// parent's prototype is grandparent
const parent = Object.create(grandparent);
parent.name = "Parent";

// child's prototype is parent
const child = Object.create(parent);

// child has no greet() — JS walks child -> parent -> grandparent and finds it
console.log("chain lookup:", child.greet()); // Hello!

// Confirm the links
console.log("proto of child is parent:", Object.getPrototypeOf(child) === parent); // true
console.log("proto of parent is grandparent:", Object.getPrototypeOf(parent) === grandparent); // true

// -------------------------------------------------------------------
// 3.2 prototype vs __proto__
// -------------------------------------------------------------------

function Animal(name) {
  this.name = name;
}

// Methods on .prototype are SHARED by every instance (memory-efficient)
Animal.prototype.speak = function () {
  return this.name + " speaks";
};

const cat = new Animal("Cat");
const cow = new Animal("Cow");

// Both instances point to the same prototype object
console.log("cat.__proto__ === Animal.prototype:", cat.__proto__ === Animal.prototype); // true
console.log("shared method:", cat.speak(), "|", cow.speak());

// The chain continues up to Object.prototype
console.log("next link is Object.prototype:", cat.__proto__.__proto__ === Object.prototype); // true

// -------------------------------------------------------------------
// 3.3 ES6 CLASS SYNTAX — sugar over the prototype mechanics above
// -------------------------------------------------------------------

class Shape {
  constructor(color) {
    this.color = color;
  }
  describe() {
    return `A ${this.color} shape`;
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color); // run the parent constructor FIRST, before using `this`
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}

const c = new Circle("red", 5);
console.log("inherited method:", c.describe()); // A red shape (from Shape)
console.log("own method:", c.area().toFixed(2)); // 78.54

// -------------------------------------------------------------------
// 3.4 instanceof — is Constructor.prototype anywhere in the chain?
// -------------------------------------------------------------------

console.log("c instanceof Circle:", c instanceof Circle); // true
console.log("c instanceof Shape:", c instanceof Shape); // true (walks the chain)
console.log("c instanceof Object:", c instanceof Object); // true (everything is an Object)

// -------------------------------------------------------------------
// BONUS: the same inheritance WITHOUT `class` (what sugar compiles to)
// -------------------------------------------------------------------

function Vehicle(wheels) {
  this.wheels = wheels;
}
Vehicle.prototype.info = function () {
  return `Has ${this.wheels} wheels`;
};

function Bike() {
  Vehicle.call(this, 2); // 1) borrow the parent constructor (like super)
}
// 2) link Bike's prototype to Vehicle's prototype
Bike.prototype = Object.create(Vehicle.prototype);
Bike.prototype.constructor = Bike; // 3) fix the constructor pointer

const bike = new Bike();
console.log("manual inheritance:", bike.info(), "|", bike instanceof Vehicle); // Has 2 wheels | true
