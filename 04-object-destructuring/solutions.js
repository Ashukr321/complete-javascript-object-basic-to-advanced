// ===================================================================
// LEVEL 04 — SOLUTIONS
// Run:  node 04-object-destructuring/solutions.js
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

// Q1. Basic
const { status, meta } = apiResponse;
console.log("Q1:", status, meta);

// Q2. Nested
const {
  data: {
    user: {
      address: { city },
    },
  },
} = apiResponse;
console.log("Q2:", city); // Pune

// Q3. Rename
const {
  data: {
    user: { id: userId },
  },
} = apiResponse;
console.log("Q3:", userId); // 99

// Q4. Default value
const { theme = "light" } = meta;
console.log("Q4:", theme); // light

// Q5. Array + object
const {
  data: {
    posts: [{ title: firstTitle }],
  },
} = apiResponse;
console.log("Q5:", firstTitle); // Hello World

// Q6. Rest to remove a key
const account = { id: 5, email: "ravi@example.com", password: "hunter2" };
const { password, ...safe } = account;
console.log("Q6:", safe); // { id: 5, email: 'ravi@example.com' }

// Q7. Destructured function parameters with a default
function formatUser({ name, role = "member" }) {
  return `${name} (${role})`;
}
console.log("Q7:", formatUser({ name: "Ravi" })); // Ravi (member)

// Q8. Destructuring inside a loop
for (const { id, title } of apiResponse.data.posts) {
  console.log("Q8:", id, title);
}
