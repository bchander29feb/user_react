1️⃣ JavaScript (ES6+) Live Coding (Very Common)

Topics:

Arrays / Strings: duplicates count, flatten array, group by, sort + edge cases
Output-based JS: hoisting, closures, this, async/await, promise order
Async problems: debounce / throttle, cancel in-flight requests, handle race conditions

Based on candidate reports from Glassdoor and AmbitionBox.

2️⃣ React Practical Tasks (Onsite / Laptop)
Build a component: table with search / filter / sort / pagination, loader / error / empty states
Build a form: validation + submit + disable on loading + map errors to fields
State management tasks: lift state up, split into components/hooks, prevent unnecessary re-renders
Debug / Refactor: fix buggy components (wrong keys, stale closure, infinite useEffect, bad dependency array) and explain
3️⃣ Redux / Context Tasks (JD-aligned)
Create a small Redux slice: actions / reducer / selectors for list + filters + async loading
Or implement Context + custom hook: avoid unnecessary re-renders (memoize provider value, split contexts)
4️⃣ Testing Tasks (Jest / React Testing Library)
Write 2–3 tests:
“renders list”
“shows error”
“form validation message”
“dispatch called”
Use getByRole, userEvent, and async findBy*
5️⃣ NAB / BFSI-Flavored Scenario Tasks
Transactions list (mask sensitive fields, safe errors)
Session timeout dialog behavior (UX + accessibility)
Role-based UI (hide/disable actions based on permissions)

Note: Some NAB teams use Codility-style timed problems (arrays / strings / logic, optimize to O(n) / O(n log n)) as a screening step for React roles.

📌 Best Way to Prepare (Practical)

Practice these 5 prompts exactly like onsite tasks:

User list table: fetch + pagination + search + sort + error/empty/loading
Payment form: amount validation + async submit + error mapping + disable button while saving
Fix a buggy component: wrong key, stale closure in useEffect, infinite loop
Redux slice: list + filter + thunk / RTK Query + memoized selector
RTL tests: one list test + one form validation test
==================================>
🔹 System Design Section (VERY IMPORTANT CHANGE)

Old:

Payment flow UI design

Modify like this 👇

Design secure banking dashboard (NAB use case)
Payment flow UI (with transaction states, retries, failures)
Role-based access (Customer / Admin / Support)
Error handling strategy (banking-grade reliability)
Security implementation (XSS, CSRF, JWT, Secure Storage)
Performance optimization (large financial data handling)

👉 Reason: Banking domain highlight karna = BIG PLUS

🔹 Add NEW Section: Banking-Specific Frontend Concepts

👉 Ye tumhari PDF me missing hai (add karo)

New Section:

11. Banking & Fintech Considerations (NAB Focus)
Handling sensitive user data (masking, encryption awareness)
Secure authentication (JWT, OAuth basics)
Session timeout handling
Accessibility (important for banking apps)
Audit logs & user activity tracking (UI level)
Handling large transaction lists (pagination, virtualization)
🔹 Coding Round (Enhance karo)

Modify like this:

Build Todo App → ❌ remove ya niche daalo
Add:
Build Transaction List UI (with filters &
 pagination)
Debounced search (customer/transactions)
Custom hook (useFetch with error + retry)
Form validation (bank-level validation rules)
Fix performance issue in large data table
🔹 Behavioral Section (Enhance karo)

Add 2 more:

Handling production issue in financial system
Working under strict deadlines (banking release cycle)
🔹Final Flow Section (Thoda strong karo)

Add:

CI/CD with production approval flow (banking compliance)
Monitoring after deployment (logs, errors)


======================>chat gpt
✅ 1️⃣ JavaScript (ES6+) Live Coding / Warm‑up

These are very common for onsite screens — either as a quick coding round or as part of a live talk‑through.

Core Topics

✔ Arrays & Strings
✔ Higher‑order functions (map/filter/reduce)
✔ Closures, Scope, Hoisting
✔ Callbacks, Promises, Async/Await
✔ Event Loop / Microtask vs Macrotask order

Example Tasks

Sum / Count Duplicates

const arr = [1, 2, 2, 3, 3, 3];
// output: {1:1, 2:2, 3:3}

Flatten Deep Array

const arr = [1, [2, [3, 4]], 5];
// [1,2,3,4,5]

Group By Key

const students = [
  { name:'Rahul', marks:72 },
  { name:'Neha', marks:65 },
  { name:'Amit', marks:72 }
];
// {72: ['Rahul','Amit'], 65:['Neha']}
Sort with Edge Cases
Sort strings vs numbers, stable sort vs unstable.

Event Loop / Async Order
Predict order:

console.log('a');
setTimeout(()=>console.log('b'), 0);
Promise.resolve().then(()=>console.log('c'));
console.log('d');

➜ Output: a d c b

Debounce / Throttle Implementation
Build your own debounce:

function debounce(fn, delay) {}
✅ 2️⃣ React Practical Build Task (Very Likely)

These are common onsite pair programming problems, typically on the interviewer’s laptop.

Realistic Tasks
🌐 A) User List Table

Build a component with:
✔ Fetch data from a mock API
✔ Search
✔ Sort by name or id
✔ Pagination
✔ Loading / Empty / Error UI

Example pseudo‑requirements:

GET /users?page=1&limit=10
search by name (input box)
click column headers to sort
🌐 B) Detail Drill‑Down

Continuing from the above:

Clicking an ID navigates to a details view
Show user info + an image
“Back” button to return

This matches exactly what you described earlier.

🌐 C) Conditional Rendering / Tabs

Build a tabs component:

<Tabs>
  <Tab label="Left">Left Content</Tab>
  <Tab label="Right">Right Content</Tab>
</Tabs>

Features:
✔ Active tab highlighting
✔ Keyboard accessibility
✔ Minimal rerenders

🌐 D) Form with Validation

Build a form:
✔ Controlled inputs
✔ Frontend validation (required, pattern, min/max)
✔ Disable submit while pending
✔ Show errors per field

✅ 3️⃣ State Management: Redux / Context

If the job description mentions global state skills:

Tasks

✔ Create a Redux slice for list + filters
✔ Async thunks for API fetch
✔ Memoized selectors
✔ Or: implement Context with custom hook

What they want to see

Separation of logic vs UI
No unnecessary re‑renders
Proper memoization
✅ 4️⃣ Testing Task (Jest / React Testing Library)

Often last part of frontend rounds.

Write tests like

✔ Render list + assert items
✔ Simulate search + assert filtered results
✔ Form validation errors
✔ Mock API + assert loading/error states

Example:

it('shows validation error when name is empty', () => {
  render(<Form />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText(/required/i)).toBeInTheDocument();
});
✅ 5️⃣ NAB / BFSI‑flavored Scenarios

Since the client is National Australia Bank, domain context can show up:
=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
curson ai

🔹 Quick JD Snapshot

React: Hooks, Context API, lifecycle
Web: JavaScript, HTML5, CSS3
Stack: TypeScript, Redux, Jest, RTL
Delivery: Git, CI/CD, Agile
Plus: Next.js, Webpack, Babel

🔹 A. Banking Panel Focus
Reliability (error handling, retries)
Security (XSS, CSRF, token handling)
Accessibility (forms, keyboard support)
Maintainability (clean code, testing)
Communication (clear explanation)
🔹 B. React Topics & Questions
Rendering
Re-render kab hota hai?
Reconciliation kya hai?
key ka use kyu hota hai?
Composition
Prop drilling vs composition
Controlled vs uncontrolled components
Hooks
Rules of Hooks
useState vs useReducer
useEffect (dependency, cleanup, stale closure)
useMemo, useCallback, React.memo
useRef use cases
Advanced
Error boundaries
Portals
Suspense
🔹 C. Lifecycle vs Hooks

Class:

componentDidMount
componentDidUpdate
componentWillUnmount

Hooks:

useEffect

👉 Migration: class → function components

🔹 D. Redux
Single source of truth
Immutable state
Reducers pure hone chahiye
Async: thunk / saga
useSelector, useDispatch
Optimistic updates
🔹 E. Context API
Provider value change → re-render
Context vs Redux
useContext usage
Context + useReducer
🔹 F. JavaScript (ES6+)
let, const
arrow vs function
destructuring
spread/rest
promises, async/await
closures
debounce/throttle
event loop basics
🔹 G. TypeScript
interface vs type
any vs unknown
generics
utility types
strict typing
🔹 H. HTML & CSS
Semantic HTML
Flexbox vs Grid
Responsive design
CSS specificity
CSS Modules / Tailwind
🔹 I. Testing (Jest + RTL)
getByRole (best practice)
userEvent
findBy / waitFor
Integration testing
Avoid testing implementation details
🔹 J. Next.js, Webpack, Babel
Next.js
SSR vs CSR vs SSG
Webpack
Loaders vs plugins
Code splitting
Babel
JS transpilation
🔹 K. Git, CI/CD, Agile
Git
Branching
Merge vs rebase
Conflict resolve
CI/CD (using GitHub Actions)
Push / PR → auto trigger
Steps:
install
build
test
Merge → deploy
Agile
Sprint
Standup
Story
🔹 L. Web & HTTP
REST API
401 vs 403
CORS
Cookies (HttpOnly, Secure)
Fetch cancellation
🔹 M. Security (Important for Banking)
XSS
CSRF
Token storage
Sensitive data handling
🔹 N. Accessibility
Keyboard navigation
aria attributes
focus management
🔹 O. Performance
React Profiler
Memoization
Lazy loading
Code splitting
🔹 P. System Design Questions
Dashboard design
Payment flow
Role-based UI
Error handling
Security
🔹 Q. Live Coding
Debounce search
Fix key issues
Redux slice
Form validation
🔹 R. Behavioral Questions
Production bug kaise fix kiya?
Team conflict kaise handle kiya?
Performance improve ka example?
🔹 S. Questions to Ask
Team ka workflow kya hai?
CI/CD kaise setup hai?
Testing expectations kya hain?
🔹 T. Final Checklist
React hooks strong hone chahiye
Redux + Context clarity
JS + TS strong
Testing knowledge
CI/CD understanding
Security basics
🔥 Final Flow (Important)
Local → Push → PR → GitHub Actions (CI) → Review → Merge → Deploy → Live