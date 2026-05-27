# Level 04 — Object Destructuring 🟡 (the real-world workhorse)

> Pull values out of objects cleanly. This is the #1 skill for handling API responses.

Almost every `fetch()` gives you back a nested JSON object. Destructuring is how you grab just
the bits you need without writing `response.data.user.address.city` ten times.

## Every way to destructure

### 1. Basic

```js
const user = { name: "Alice", age: 28 };
const { name, age } = user;
```

### 2. Renaming

```js
const { name: userName } = user; // userName = "Alice"
```

### 3. Default values (used only when the key is `undefined`)

```js
const { country = "India" } = user; // "India" if user.country is missing
```

### 4. Rename + default together

```js
const { role: userRole = "guest" } = user;
```

### 5. Nested

```js
const order = { customer: { address: { city: "Mumbai" } } };
const { customer: { address: { city } } } = order; // "Mumbai"
```

### 6. Mixed object + array

```js
const res = { items: [{ product: "Book" }] };
const { items: [{ product }] } = res; // "Book"
```

### 7. Rest (collect the leftovers)

```js
const config = { host: "localhost", port: 3000, debug: true };
const { host, ...rest } = config; // rest = { port: 3000, debug: true }
```

### 8. Removing a key (the rest trick)

```js
const { password, ...safeUser } = userWithPassword; // safeUser has no password
```

### 9. In function parameters (clean, self-documenting APIs)

```js
function greet({ name, role = "user" }) {
  return `Hello ${name}, you are a ${role}`;
}
```

### 10. In loops

```js
for (const { id, title } of posts) {
  console.log(id, title);
}
```

## 🌍 Real-world API shape used in this level

```js
// GET /api/orders/42  (a realistic nested response)
const apiResponse = {
  status: 200,
  data: {
    order: {
      id: 42,
      customer: { name: "Aisha", address: { city: "Bengaluru", pincode: "560001" } },
      items: [
        { product: "Keyboard", qty: 1, price: 1999 },
        { product: "Mouse", qty: 2, price: 499 },
      ],
    },
  },
  meta: { requestId: "req_8h2k", cached: false },
};
```

`examples.js` destructures this exact shape every way listed above.

---

## ✍️ Practice questions

(Use the API response in `practice.js`.)

1. Basic: pull `status` and `meta` from the top-level response.
2. Nested: pull the customer's `city` in one destructuring statement.
3. Rename: extract `data.user.id` as `userId`.
4. Default: extract `theme`, defaulting to `"light"` when missing.
5. Array+object: get the `product` of the **first** item.
6. Rest: split a user object into `{ password }` and `...safe` (drop the password).
7. Function params: write `formatUser({ name, role = "member" })`.
8. Loop: destructure `{ id, title }` out of an array of posts.

### 🧠 Interview questions

1. What is destructuring and how does it differ from direct property access?
2. How do you rename while destructuring?
3. How do defaults work — exactly when are they applied?
4. Destructure `city` from `{ user: { address: { city: "Patna" } } }`.
5. What does rest do in destructuring? Give an example.
6. How do you remove a key from an object using destructuring?

---

▶️ `node 04-object-destructuring/examples.js`
