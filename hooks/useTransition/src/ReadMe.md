🧠 useTransition (Simple & Meaningful Definition)

React useTransition

👉 useTransition ek React hook hai jo slow ya heavy state updates ko background (low priority) me chalata hai, taaki UI smooth rahe aur lag na kare.

⚡ Simple meaning

“Heavy kaam baad me karo, pehle UI ko responsive rakho”

📌 Kahan use hota hai?
🔹 1. Large lists filter/search
1000+ items filtering
Google/Amazon style search
🔹 2. Heavy UI updates
big tables sorting
dashboards rendering
🔹 3. Page navigation (React/Next.js apps)
slow page transitions
data-heavy pages
🔹 4. Autocomplete / suggestions
search suggestions
live filtering
🧠 Real example idea

👉 Jab user type kare:

typing instant hoti hai
filtering background me hoti hai
UI freeze nahi hota
⚡ One-line yaad rakh

👉 useTransition UI ko smooth banane ke liye heavy updates ko low priority pe shift karta hai

👉 useTransition kisi bhi heavy state update ke liye use hota hai, chahe data:

API se aaya ho ✔
ya local array ho ✔

🔥 Kab use hota hai?

1. Local data (no API)

✔ 10k items filter
✔ table sorting
✔ search in array
