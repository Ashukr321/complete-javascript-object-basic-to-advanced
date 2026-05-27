# Level 03 — Prototype & Inheritance 🟡

> The engine behind every kind of JS inheritance.

## The prototype chain

Every object has a hidden link called `[[Prototype]]`. When you read a property, JS looks on
the object itself; if it's not there, it walks **up the chain** until it finds it or hits `null`.

```
child  →  parent  →  grandparent  →  Object.prototype  →  null
```

```js
const grandparent = { greet() { return "Hello!"; } };
const parent = Object.create(grandparent);
const child = Object.create(parent);

child.greet(); // "Hello!" — found 2 levels up
```

## `prototype` vs `__proto__`

- **`Fn.prototype`** — only **functions** have this. It's the object that becomes the
  `[[Prototype]]` of instances made with `new Fn()`.
- **`obj.__proto__`** (a.k.a. `Object.getPrototypeOf(obj)`) — **every** object has this. It's
  the actual link to its prototype.

```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + " speaks"; };

const cat = new Animal("Cat");
cat.__proto__ === Animal.prototype; // true
```

## ES6 classes = syntactic sugar

Classes don't add a new inheritance model — they're a cleaner way to write the prototype code above.

```js
class Shape {
  constructor(color) { this.color = color; }
  describe() { return `A ${this.color} shape`; }
}
class Circle extends Shape {
  constructor(color, radius) {
    super(color);          // MUST call before using `this`
    this.radius = radius;
  }
  area() { return Math.PI * this.radius ** 2; }
}
```

## `instanceof`

Checks whether a constructor's `.prototype` appears anywhere in the object's chain.

```js
const c = new Circle("red", 5);
c instanceof Circle; // true
c instanceof Shape;  // true (walks the chain)
c instanceof Object; // true
```

---

## ✍️ Practice questions

1. Build a 3-level chain with `Object.create` and call a method defined on the top object.
2. Add a `speak` method to a constructor's `.prototype` and create two instances that share it.
3. Verify `instance.__proto__ === Constructor.prototype`.
4. Write an ES6 `class Vehicle` and a `class Bike extends Vehicle` that calls `super`.
5. Show that `bike instanceof Vehicle` and `bike instanceof Object` are both `true`.
6. Re-implement the `Bike extends Vehicle` relationship **without** the `class` keyword.

### 🧠 Interview questions

1. Explain the prototype chain. What happens when a property isn't found?
2. Difference between `Function.prototype` and `obj.__proto__`?
3. Are ES6 classes "just sugar"? What happens under the hood?
4. What does `super` do, and why must it be called first?
5. How does `instanceof` work, and what are its limitations?
6. How would you implement inheritance without `class`?

---

▶️ `node 03-prototype-and-inheritance/examples.js`
