React / JavaScript Interview Question List

Q1. Fix infinite re-render in interview status fetcher
Q2. Build useDebouncedValue hook

Q3. Implement auto-scroll chat with "Jump to latest"

Q4. Convert class component to hooks (fix stale state bug)

Q5. Build controlled Tabs component

Q6. Truncate chat history by token budget

Q7. Parse and inject prompt template variables

Q8. Coalesce proctoring alerts in a burst

Q9. Compute video grid layout

Section 2 — Data Processing & Utility Functions

Q10. Mask PII before showing logs in UI

Problem: Redact sensitive data from text.

Requirements:

Mask emails → j***@domain.com
Mask phone numbers (10+ digits) → last 4 digits visible
Mask Aadhaar-like 12-digit numbers → only last 4 digits visible
Section 3 — Async, Fetch & Real-Time

Q11. Implement retry with exponential backoff

Problem: Retry failed API calls.

Requirements:

Retry on network errors and HTTP status ≥ 500
Exponential backoff: 500ms → 1000ms → 2000ms
Respect AbortSignal
Throw the last error after retries are exhausted
Do not retry on 4xx errors (except 429)
For 429, honor Retry-After header (fallback: 1000ms)

Q12. Stream LLM response from SSE endpoint

Problem: Implement a streaming hook using fetch + ReadableStream (not EventSource).

Requirements:

Return:
text
isStreaming
error
start(prompt)
stop()
Append streamed deltas to text
stop() aborts request and preserves partial text
Gracefully handle malformed chunk lines

Q13. Optimistic message send with rollback

Problem: Implement send flow with optimistic UI.

Requirements:

Add temporary message immediately
Replace temporary message with server response on success
Mark message as failed on error and keep it for retry
Prevent duplicate sends while a message is sending
Preserve message order
Keep logic unit-testable without DOM dependencies

Q14. Build WebSocket reconnect hook

Problem: Manage reconnecting socket state.

Requirements:

Exponential backoff reconnect (max 5 attempts)
Cleanup socket on unmount
Ignore stale socket events after unmount
Expose:
connection status
last message
send()
close()
Section 4 — UI Coding (React + JavaScript)

Q15. Infinite scroll with Intersection Observer

Problem: Load next page when sentinel becomes visible.

Requirements:

Deduplicate items by ID
Prevent duplicate fetches for the same cursor
Disconnect observer on unmount
Show loading and end states

Q16. Toast alert queue with priority

Problem: Show proctoring alerts with queue rules.

Requirements:

Critical alerts appear first
Maximum 3 visible alerts
Remaining alerts stay queued
Auto-dismiss non-critical alerts after 5 seconds
Critical alerts require manual dismissal
No timer leaks after dismiss or unmount

Q17. Countdown timer hook (drift-safe)

Problem: Implement an interview section timer.

Requirements:

Use wall-clock time (Date.now) to avoid interval drift
Support pause and resume
Preserve remaining time while paused
Fire expiration callback only once

Q18. Form validation: Interview Consent

Problem: Build a consent form with enable/disable logic.

Requirements:

Three required checkboxes
"I Agree" button enabled only when all are checked
Prevent double submit
Keyboard accessible (Tab + Space)
Show inline error if Enter is pressed before completion
Call onAgree once with an ISO timestamp

Q19. Drag-and-drop reorder interview questions

Problem: Reorder generated questions in the UI.

Requirements:

Reorder via drag handle or up/down buttons
Call onReorder(newQuestionsArray)
Avoid mutating original array
Preserve focus on moved item
No external drag-and-drop library required
Section 5 — Debugging / Refactor Tasks

Q20. Fix memory leak in media preview component

Problem: Camera remains active after navigation.

Requirements:

Stop all media tracks on unmount
Handle component unmount before media promise resolves

Q21. Fix re-render storm in chat composer

Problem: Every keystroke re-renders hundreds of message rows.

Requirements:

Typing in composer should not re-render the entire message list
Keep behavior unchanged
Briefly explain the optimization approach

Q22. Fix hydration mismatch in timestamp component

Problem: Works locally but fails in SSR production.

Requirements:

No hydration warnings in Next.js / React SSR
Update relative time every 60 seconds on the client
Section 6 — Mini Live-Coding App (Capstone)

Q23. Build "Berri Question Generator" (45 min)