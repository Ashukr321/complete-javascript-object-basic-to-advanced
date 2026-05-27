// ===================================================================
// LEVEL 04 — Object Destructuring (with a real API response)
// Run me:  node 04-object-destructuring/examples.js
// ===================================================================

// -------------------------------------------------------------------
// A realistic API payload — the shape you get back from fetch().
// We will destructure THIS object every possible way below.
// -------------------------------------------------------------------
const apiResponse = {
  status: 200,
  data: {
    order: {
      id: 42,
      customer: {
        name: "Aisha",
        address: { city: "Bengaluru", pincode: "560001" },
      },
      items: [
        { product: "Keyboard", qty: 1, price: 1999 },
        { product: "Mouse", qty: 2, price: 499 },
      ],
    },
  },
  meta: { requestId: "req_8h2k", cached: false },
};

// -------------------------------------------------------------------
// WAY 1 — BASIC: grab top-level keys
// -------------------------------------------------------------------
const { status, meta } = apiResponse;
console.log("1 basic:", status, meta.requestId); // 200 req_8h2k

// -------------------------------------------------------------------
// WAY 2 — RENAMING: extract a key under a new variable name
// -------------------------------------------------------------------
const { status: httpStatus } = apiResponse;
console.log("2 rename:", httpStatus); // 200

// -------------------------------------------------------------------
// WAY 3 — DEFAULT VALUES: used only when the key is undefined
// -------------------------------------------------------------------
// `meta` has no `locale`, so the default kicks in; `cached` exists so its value wins
const { locale = "en-IN", cached = true } = meta;
console.log("3 default:", locale, cached); // en-IN false

// -------------------------------------------------------------------
// WAY 4 — RENAME + DEFAULT together
// -------------------------------------------------------------------
const { region: dataCenter = "ap-south-1" } = meta;
console.log("4 rename+default:", dataCenter); // ap-south-1

// -------------------------------------------------------------------
// WAY 5 — NESTED: dig several levels deep in one statement
// -------------------------------------------------------------------
const {
  data: {
    order: {
      customer: {
        address: { city, pincode },
      },
    },
  },
} = apiResponse;
console.log("5 nested:", city, pincode); // Bengaluru 560001

// -------------------------------------------------------------------
// WAY 6 — MIXED object + array: reach into the first array element
// -------------------------------------------------------------------
const {
  data: {
    order: {
      items: [{ product: firstProduct }],
    },
  },
} = apiResponse;
console.log("6 mixed:", firstProduct); // Keyboard

// -------------------------------------------------------------------
// WAY 7 — REST: collect everything that's left into one object
// -------------------------------------------------------------------
const { id, ...orderWithoutId } = apiResponse.data.order;
console.log("7 rest keys left:", Object.keys(orderWithoutId)); // ['customer', 'items']

// -------------------------------------------------------------------
// WAY 8 — REMOVE A KEY: the classic "strip the password" trick
// -------------------------------------------------------------------
const userWithPassword = { id: 7, name: "Aisha", password: "s3cret" };
const { password, ...safeUser } = userWithPassword;
console.log("8 remove key:", safeUser); // { id: 7, name: 'Aisha' }

// -------------------------------------------------------------------
// WAY 9 — FUNCTION PARAMETERS: self-documenting, with defaults
// -------------------------------------------------------------------
// Destructure right in the parameter list; `role` defaults to "user"
function greet({ name, role = "user" }) {
  return `Hello ${name}, you are a ${role}`;
}
console.log("9 params:", greet({ name: "Aisha", role: "admin" })); // ...admin
console.log("9 params default:", greet({ name: "Bob" })); // ...user

// -------------------------------------------------------------------
// WAY 10 — IN A LOOP: destructure each element while iterating
// -------------------------------------------------------------------
// Loop the order items, pulling product + price out of each one
for (const { product, price } of apiResponse.data.order.items) {
  console.log("10 loop item:", product, "₹" + price);
}

// -------------------------------------------------------------------
// BONUS — SAFE destructuring of a possibly-missing branch
// Give the missing level a default {} so nested destructuring won't crash
// -------------------------------------------------------------------
const { data: { payment = {} } = {} } = apiResponse;
const { method = "unknown" } = payment;
console.log("bonus safe:", method); // unknown (payment didn't exist, no crash)
