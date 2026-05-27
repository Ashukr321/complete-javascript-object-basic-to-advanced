// ===================================================================
// LEVEL 07 — SOLUTIONS
// Run:  node 07-object-immutability/solutions.js
// ===================================================================

"use strict";

// Q1. Freeze blocks modify/add/delete
const user = { name: "Ravi" };
Object.freeze(user);
try { user.name = "Sam"; } catch (e) {}
try { user.age = 30; } catch (e) {}
try { delete user.name; } catch (e) {}
console.log("Q1:", user); // { name: 'Ravi' }

// Q2. Shallow-freeze gap
const data = { id: 1, profile: { bio: "hi" } };
Object.freeze(data);
data.profile.bio = "changed"; // nested object was NOT frozen
console.log("Q2:", data.profile.bio); // "changed"

// Q3. deepFreeze protects nested objects
function deepFreeze(o) {
  for (const name of Object.getOwnPropertyNames(o)) {
    const value = o[name];
    if (value && typeof value === "object") deepFreeze(value);
  }
  return Object.freeze(o);
}
const data2 = deepFreeze({ id: 2, profile: { bio: "locked" } });
try { data2.profile.bio = "nope"; } catch (e) {}
console.log("Q3:", data2.profile.bio); // "locked"

// Q4. const blocks rebinding, not mutation
const box = { items: 0 };
box.items = 5; // allowed
console.log("Q4:", box.items); // 5
// box = {}; // would throw: Assignment to constant variable

// Q5. Seal: modify yes, add no
const sealed = Object.seal({ status: "open" });
sealed.status = "closed"; // works
try { sealed.priority = "high"; } catch (e) {} // blocked
console.log("Q5:", sealed); // { status: 'closed' }

// Q6. isFrozen check
console.log("Q6:", Object.isFrozen(user)); // true
