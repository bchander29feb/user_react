Web security ka matlab “code chhupana” nahi hota 👍 — real world me security ka focus hota hai data protect karna + attacks prevent karna + server safe rakhna.

Web Security ko maintain karte hain ====>

🔐 1. Input Validation (MOST IMPORTANT)
Input validation
👉 User jo bhi input deta hai usko trust nahi karte
✔ email format check
✔ password rules
✔ number/string sanitize

if (!email.includes("@")) {
throw new Error("Invalid email");
}

🧹 2. XSS Protection (Frontend Attack)
Cross-Site Scripting (XSS)

👉 attacker malicious JS inject karta hai

❌ unsafe: div.innerHTML = userInput;

✔ safe: div.textContent = userInput;

🔒 3. Authentication (Login Security)

Authentication

✔ JWT / session based login
✔ token expire hona chahiye
✔ password hashing (never plain text)

🔑 5. HTTPS (must)

HTTPS

👉 data encrypt hota hai network me

✔ http ❌ unsafe
✔ https ✔ secure

🧱 9. Frontend security rules

✔ never store sensitive data in localStorage
✔ avoid exposing secrets in frontend
✔ environment variables use karo

===> Cross-Site Request Forgery (CSRF)

🔥 Simple example

👉 tum logged in ho bank me
👉 attacker ek hidden request bhejta hai:
Transfer ₹10000 to hacker account
👉 browser automatically cookies send karta hai
👉 server ko lagta hai tumne request bheji hai
❌ but actually attacker ne kiya

⚡ Isko kehte hain:
👉 CSRF (Cross-Site Request Forgery)

🧠 Real flow
User login (cookie saved)
↓
User visits malicious site
↓
Hidden request sent
↓
Server thinks it's real user

🔒 Isse kaise bachate hain?
✔ 1. CSRF Token

👉 har request me unique token bhejo

✔ 2. SameSite Cookies
Set-Cookie: sessionId=abc; SameSite=Strict;
✔ 3. Authorization header use karo

👉 token header me bhejo (cookies avoid karo)

✔ 4. POST + validation

👉 sensitive kaam GET se mat karo

🧠 Real-world usage

✔ banking apps
✔ payment systems
✔ login-protected APIs
