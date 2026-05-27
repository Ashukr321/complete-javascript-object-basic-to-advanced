// ===================================================================
// LEVEL 06 — SOLUTIONS
// Run:  node 06-iterating-objects/solutions.js
// ===================================================================

const scores = { math: 90, science: 85, history: 70 };

// Q1. Guarded for...in
for (const key in scores) {
  if (Object.hasOwn(scores, key)) console.log("Q1:", key, scores[key]);
}

// Q2. Object.values
console.log("Q2:", Object.values(scores)); // [90, 85, 70]

// Q3. entries + for...of
for (const [subject, score] of Object.entries(scores)) {
  console.log("Q3:", `${subject} = ${score}`);
}

// Q4. for...of on a plain object throws
try {
  for (const v of scores) console.log(v);
} catch (e) {
  console.log("Q4:", e.constructor.name); // TypeError
}

// Q5. Sum the values
const total = Object.values(scores).reduce((sum, n) => sum + n, 0);
console.log("Q5:", total); // 245

// Q6. Filter entries, rebuild object
const passed = Object.fromEntries(
  Object.entries(scores).filter(([, score]) => score >= 85)
);
console.log("Q6:", passed); // { math: 90, science: 85 }

// Q7. Non-enumerable property
Object.defineProperty(scores, "_secret", { value: "hidden", enumerable: false });
console.log("Q7 keys:", Object.keys(scores)); // no _secret
console.log("Q7 names:", Object.getOwnPropertyNames(scores)); // includes _secret
