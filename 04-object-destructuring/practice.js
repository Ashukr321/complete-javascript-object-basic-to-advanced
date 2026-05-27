// ===================================================================
// LEVEL 04 — PRACTICE  (destructure the real API response below)
// Run:  node 04-object-destructuring/practice.js
// ===================================================================

const apiResponse = {
  status: 200,
  data: {
    user: {
      id: 99,
      name: "Ravi",
      address: { city: "Pune", country: "India" },
    },
    posts: [
      { id: 1, title: "Hello World" },
      { id: 2, title: "Learning Objects" },
    ],
  },
  meta: { requestId: "req_xyz" },
};

// -------------------------------------------------------------------
// Q1. Basic: pull `status` and `meta` from apiResponse.
// -------------------------------------------------------------------
// TODO: const { ... } = apiResponse;
// console.log("Q1:", status, meta);

// -------------------------------------------------------------------
// Q2. Nested: pull the user's `city` in ONE destructuring statement.
// -------------------------------------------------------------------
// TODO
// console.log("Q2:", city); // "Pune"

// -------------------------------------------------------------------
// Q3. Rename: extract data.user.id as `userId`.
// -------------------------------------------------------------------
// TODO
// console.log("Q3:", userId); // 99

// -------------------------------------------------------------------
// Q4. Default: extract `theme` from meta, defaulting to "light".
// -------------------------------------------------------------------
// TODO
// console.log("Q4:", theme); // "light"

// -------------------------------------------------------------------
// Q5. Array + object: get the `title` of the FIRST post.
// -------------------------------------------------------------------
// TODO
// console.log("Q5:", firstTitle); // "Hello World"

// -------------------------------------------------------------------
// Q6. Rest: drop `password`, keep the rest as `safe`.
// -------------------------------------------------------------------
const account = { id: 5, email: "ravi@example.com", password: "hunter2" };
// TODO: const { ... } = account;
// console.log("Q6:", safe); // { id: 5, email: 'ravi@example.com' }

// -------------------------------------------------------------------
// Q7. Function params: write formatUser({ name, role = "member" }).
// -------------------------------------------------------------------
// TODO
// console.log("Q7:", formatUser({ name: "Ravi" })); // "Ravi (member)"

// -------------------------------------------------------------------
// Q8. Loop: destructure { id, title } from each post.
// -------------------------------------------------------------------
// TODO: for (const { ... } of apiResponse.data.posts) { ... }
