🔥 React Interview Notes

==================================================
🧠 how can we clear the cache from useMemo ??

items same rahe ✅

const [counter, setCounter] = useState(0);

const result = useMemo(() => {
  console.log("useMemo ran");
  return expensiveCalculation(items);
}, [items, counter]);

Button click karo ✅
counter change hoga ✅

<button onClick={() => setCounter(c => c + 1)}>
  Refresh
</button>

Item same rahe, phir bhi cache jaisi memoized value ko refresh karwana 
ho to ek counter state bana sakte hain. Button click par counter update
hoga aur useMemo dobara run ho jayega.

==================================================

🧠 Class Components vs Functional Components  ??

  Class Components
	ES6 class se bante hain
	render() method required
	State ke liye this.state use hota hai
	Lifecycle methods (componentDidMount, etc.) hote hain
	this keyword use karna padta hai	

  Functional Components
	Simple JavaScript functions hote hain
	Direct JSX return karte hain
	State ke liye useState hook use hota hai
	useEffect lifecycle handle karta hai
	Modern React ka recommended pattern
==================================================
🧠 Virtual DOM Kya Hai?

👉 Virtual DOM actual DOM ki lightweight copy hoti hai.
👉 React pehle Virtual DOM update karta hai.
👉 Phir old aur new Virtual DOM compare karta hai.
👉 Sirf changed part Actual DOM mein update hota hai.

Benefits

✅ Fast Rendering
✅ Better Performance
✅ Less DOM Manipulation

Real DOM: Browser का actual DOM होता है। इसमें कोई भी change करना महँगा (slow) होता है
क्योंकि हर update पर पूरा DOM tree को re-render करना पड़ता है।
Virtual DOM: React एक lightweight JavaScript object के रूप में DOM की copy रखता है। 
जब state या props बदलते हैं, React पहले Virtual DOM को update करता है → फिर पुराना और 
नया Virtual DOM compare (diffing) करता है → और सिर्फ वही changes real DOM में apply 
करता है।
इसलिए Virtual DOM directly पूरे DOM को update नहीं करता, बल्कि minimum updates 
real DOM में apply करता है → यही कारण है कि ये faster है।

==================================================
🧠 Reconciliation Kya Hai?
👉 Reconciliation React का वो process है जिसमें old Virtual DOM और 
    new Virtual DOM compare (diff) करके actual UI updates decide किए जाते हैं 
👉 React me reconciliation ka matlab hota hai:
    UI ko update karne ka process jab state ya props change hote hain 
👉 State ya Props change hone par Reconciliation run hota hai.

Benefits
✅ Fast Updates
✅ Better Performance
✅ Minimum DOM Manipulation

==================================================
🧠 Controlled और Uncontrolled Components में क्या फर्क है?

✅ Controlled Component
जब किसी form input (जैसे input, textarea, select) का value React state
से control होता है, तो उसे Controlled Component कहते हैं।
 
मतलब → React state ही single source of truth है।
Change करने पर हम onChange से state update करते हैं।
फायदा: Input data React के control में होता है → 
validation, formatting, conditionally update करना आसान है।

Uncontrolled Component
जब input का value React state में नहीं, 
बल्कि सीधे DOM के अंदर (default behavior) manage होता है,
 तो उसे Uncontrolled Component कहते हैं।
इसमें value access करने के लिए ref का use करना पड़ता है।

फायदा: Simple forms के लिए less code. लेकिन validation और control React से करना मुश्किल।

==================================================
🧠 🔹 Fiber क्यों आया?
React Fiber is the reconciliation engine introduced in React 16.
It is responsible for efficiently updating the UI by breaking 
rendering work into smaller units and prioritizing important updates.
This helps React create smoother user experiences and improves performance, 
especially in complex applications.

React 15 और पुराने version में:
React UI को render करता था एक साथ पूरा (stack reconciliation)
अगर UI बड़ा या complex था, तो browser freeze हो सकता था
React Fiber के साथ:
React अब work को छोटे pieces में divide करता है
Important updates (जैसे user typing) पहले process होते हैं
Low-priority work बाद में होता है
UI हमेशा smooth और responsive रहता है
 
Old React: एक heavy task पूरे browser को block कर देता है
Fiber React: CPU की तरह multi-tasking करता है → urgent task पहले, 
long task बाद में, UI freeze नहीं होता
 
React Fiber React का new reconciler है जो UI rendering को small chunks में
divide करता है, priority set करता है और updates को interrupt/continue कर सकता है,
जिससे UI smooth और fast रहता है।
 
 
Real-Life Example (Performance)
Header और Navigation सबसे पहले दिखते हैं
Main content जैसे ProductList बाद में lazy load होता है
Footer last में render होता है
इससे user को fast UI feedback मिलता है और app smooth लगता है

==================================================

🧠 React Server Components vs SSR?

SSR aur React Server Components dono server side par kaam karte hain,
lekin unka purpose alag hai.

Server-Side Rendering : 
SSR (Server-Side Rendering) mein server page ka HTML generate karke browser ko bhejta hai,
lekin component ki JavaScript bhi client ko bheji jati hai taaki hydration ho sake aur 
page interactive ban sake.

React Server Components:
React Server Components are components that execute only on the server.
Their JavaScript is not included in the client bundle and is not sent to the browser. 
The client receives only the rendered output and the React Server Component payload.
This reduces the JavaScript bundle size, improves performance, and allows data fetching
to happen directly on the server.

our html and js will be excuted on server itself and just we will geth the output only.


CSR:
CSR is a rendering approach where React renders the UI in the browser after 
downloading and executing the JavaScript bundle. The rendering logic runs
on the client side.

==================================================

🧠 React में Hydration क्या है?
Hydration = Server से आए static HTML को React के JavaScript के साथ connect करना।
 
Hydration का मतलब है:
Server-Side Rendering (SSR) से जो static HTML browser को मिला है, React उसे फिर से 
"activate" करता है ताकि वो interactive बन

1. Server-Side Rendering (SSR)
Server पहले से HTML भेज देता:सके।
 
<div id="root">
  <h1>Hello User</h1>
  <button>Click Me</button>
</div>

ये HTML fast load हो जाएगा, लेकिन अभी button पर click करने से कुछ नहीं होगा
 क्योंकि कोई JavaScript attached नहीं है।
 
Hydration (Client-Side React Attach)
Browser में React इस HTML को "hydrate" करता है — यानी event listeners जोड़ देता है।
 
Why we need to do hydration process in react ?
Normal React (CSR) → HTML और JS browser में एक ही समय में generate होते हैं 
→ Hydration की जरूरत नहीं।

Next.js या कोई SSR setup → Server पहले से HTML भेजता है → React को attach करना पड़ता है 
→ Hydration process चाहिए।

🔹 Hydration क्या है?
 Server से भेजे गए पहले से बने (static) HTML को React की JavaScript से attach
 करना ताकि वह interactive बन जाए।
 
Context में समझें
Server-Side Rendering (SSR) में:
Server पहले से HTML generate करके browser को भेज देता है।
यह HTML static होती है, यानी दिखती तो है लेकिन interactive नहीं होती।
React JS attach करना (Hydration)
Browser में React का JS bundle load होता है।
React HTML elements से connect होता है, और अब वे interactive हो जाते हैं।
 
जैसे: onClick, state changes, form handling, आदि।
 

 
import ReactDOM from "react-dom/client";
import App from "./App";
// hydrateRoot use होता है
ReactDOM.hydrateRoot(document.getElementById("root"), <App />);
अब <button> पर onClick event काम करने लगेगा।
 
Hydration = Server से आए static HTML को React के JavaScript के साथ connect करना।

==================================================
what does Babel transform to?

Babel is JavaScript compiler = Babel transforms JSX and modern JavaScript syntax into 
plain JavaScript that older and current browsers can understand.


Babel ek JavaScript compiler hai jo modern JavaScript (ES6+, ESNext) 
aur JSX ko browser-compatible JavaScript mein transform karta hai.
==================================================
🧠 React.memo

👉 React.memo component ko unnecessary re-render hone se bachata hai.

👉 Agar props change nahi hote to component dubara render nahi hota.

Use Cases

✅ Large Lists

✅ Expensive Components

✅ Dashboard Widgets

--------------------------------------------------

🧠 useMemo

👉 Expensive calculation ke result ko cache karta hai.

Use Cases

✅ Heavy Calculations

✅ Filtering Large Lists

✅ Derived Values

Easy Rule

👉 Value Save Karni Hai → useMemo

--------------------------------------------------

🧠 useCallback

👉 Function reference ko memoize karta hai.

Use Cases
✅ Child Component Optimization
✅ React.memo ke saath
Easy Rule

👉 Function Save Karna Hai → useCallback

--------------------------------------------------
🧠 useEffect ??
useEffect React me side effects handle karne ke liye use hota hai.
Side effects = wo kaam jo component ke render ke bahar hota hai, jaise:

API call / data fetch
DOM update
Timer set karna (setTimeout, setInterval)
LocalStorage / sessionStorage read/write


1️.API Call
React me API call ke liye useEffect ka use kiya jata hai 
taaki data fetch sirf ek baar ho aur component baar-baar re-render na ho.
Agar useEffect na ho, to API call har render me repeat hogi aur
performance slow ho jayegi.
 
2.DOM Update
	DOM update ko useEffect me handle kiya jata hai taaki update 
	render ke baad safe ho aur unnecessary DOM changes na ho.
	Agar useEffect na ho, to DOM har render me update hoga, 
	performance slow hogi aur React ke Virtual 
	DOM ka sync kharab ho sakta hai
 
3.Timer (setTimeout / setInterval)
	Timers ko useEffect me handle kiya jata hai taaki component 
	ke render ke baad timer set ho aur cleanup ho sake.
	Agar useEffect na ho, to har render me naya timer 
	create hoga, multiple timers chalenge aur 
	UI unpredictable ho sakta hai.


--------------------------------------------------
🧠 useEffect और useLayoutEffect में अंतर (Simple Explanation?
 
useEffect → Render के बाद चलता है (asynchronous)
React पहले UI को screen पर paint कर देता है →
फिर useEffect चलता है।
 
✔ Browser UI ब्लॉक नहीं होती
✔ fast rendering
✔ most common use-case
 
useLayoutEffect → Render से पहले चलता है (synchronous)
React UI को paint करने से पहले useLayoutEffect का code चलाता है।
 
✔ UI flicker रोकने के लिए
✔ DOM measure करने के लिए
✔ scroll position set करने के लिए
 
क्यों useLayoutEffect तेज माना जाता है?
क्योंकि यह synchronous है:
React को UI दिखाने से पहले इसे finish करना पड़ता है।
 
इसलिए अगर इसमें भारी logic डाल दिया → UI slow लगेगी।
इसलिए useEffect ज़्यादातर cases में बेहतर है।
React Interview Most Important Topics
==================================================
🧠 useTransition ??
useTransition React ka hook hai jo non-urgent updates ko low priority par
 run karne deta hai taaki UI responsive rahe.
 
 Important UI updates pehle dikhao, heavy updates baad mein karo.
 
 Maan lo user search kar raha hai aur 10,000 items filter ho rahe hain:	
 const [isPending, startTransition] = useTransition();
 
 isPending
Batata hai transition chal raha hai ya nahi.

startTransition
Low-priority update wrap karta hai.

✅ Large lists
✅ Search/filter UI
✅ Heavy rendering
✅ Charts/tables
✅ Tab switching with expensive content

==================================================
🧠 useTransition vs useDeferredValue (Interview Answer) ??

useTransition vs useDeferredValue (Interview Answer)
Dono React 18 hooks hain jo UI ko responsive banane ke liye use hote hain, 
lekin unka use case alag hai.

1. useTransition
Jab koi state update low priority ho aur aap UI ko block nahi karna chahte.
Kya hota hai?
Input field high priority hai.
Expensive filtering low priority hai.
User typing smooth rahegi.
React background mein heavy update karega.

2. useDeferredValue
useDeferredValue kisi value ka delayed version deta hai taaki expensive UI updates turant na ho aur 
user interface responsive rahe.

Jab aap kisi value ka delayed version chahte ho.
ya hota hai?
User jo type kar raha hai uska latest value search mein hai.
deferredSearch thoda delay se update hota hai.
Expensive filtering har keystroke par immediately nahi chalegi.


==================================================

🧠 useState batching in React 18 or Automatic Batching?

Batching in React is a performance optimization where multiple state updates are grouped together
and React performs a single re-render instead of re-rendering after every state update

👉 React multiple state updates ko ek render mein combine kar deta hai.
Example
setName("Bhuvan");
setAge(25);
setCity("Delhi");
👉 Sirf 1 render hoga.

Benefits
✅ Better Performance
✅ Less Re-rendering
	
	another example : 
	setCount(count + 1);
	setCount(count + 1);
	setCount(count + 1); ===> 1

	Correct approach:
	setCount(prev => prev + 1);
	setCount(prev => prev + 1);
	setCount(prev => prev + 1);

===================================================

🧠 Rules of Hooks?
1. Hooks ko sirf Top Level par call karo
2. Hooks ko sirf React Function Components ya Custom Hooks mein use karo

===================================================
Form validation using hooks only ?? 
// ✅ Validation
  const handleValidation = () => {
    let errors = {};
    let isValid = true;

    if (!formData.email) {
      errors.email = "Please enter your email";
      isValid = false;
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      errors.email = "Enter a valid email";
      isValid = false;
    }

    if (!formData.password) {
      errors.password = "Enter your password";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };
  
===================================================

🧠 Code Splitting

👉 Code Splitting का मतलब है कि आपका JavaScript bundle एक साथ नहीं बल्कि'
छोटे-छोटे chunks में load हो।
यह technique initial load fast करने और large applications को optimize करने के
 लिए use होती है। 
 
क्यों जरूरी है?
अगर app बहुत बड़ा है → पूरी JS एक साथ load होगी → slow first render
User को वो code चाहिए जो अभी view में है → बाकी code बाद में load कर सकते हैं

✅ Fast Initial Load

✅ Better Performance

✅ Smaller Bundle Size

Types

1. Route Based Code Splitting
   const Home = lazy(() => import("./Home"));
👉 Route open hone par hi component load hoga.

2. Component-based Code Splitting
👉 Specific heavy components ko split karna
const Chart = lazy(() => import("./components/Chart"));

👉 Example:
charts 📊
modals
dashboards

 3. Dynamic import (manual code splitting)
 
import("./utils/math").then((module) => {
  console.log(module.add(2, 3));
});
👉 Use cases:
conditional loading
on-demand features
👉 Code splitting 3 ways se hota hai: routes, components, aur dynamic imports



--------------------------------------------------

🧠 React Lifecycle

React में Lifecycle Methods (या React Life Cycle) का मतलब है —
किसी React component के बनने से लेकर हटने तक के पूरे जीवन के चरण (phases)।
हर React component का एक Life Cycle होता है —
जिसमें तीन मुख्य चरण आते हैं 👇

1. componentDidMount()
2. componentDidUpdate()
3. componentWillUnmount()

React Hooks में ==> useEffect() वही काम करता है जो Class Components में 
Lifecycle Methods करते हैं।


3 Main Phases

1. Mounting or 

Component pehli baar render hota hai.

Function Component:

useEffect(() => {
   console.log("Mounted");
}, []);

Use Cases

✅ API Calls

✅ Data Fetching

✅ Event Listeners

--------------------------------------------------

2. Updating

Jab State ya Props change hote hain.

Function Component:

useEffect(() => {
   console.log("Updated");
});

Use Cases

✅ Data Update
✅ Side Effects

--------------------------------------------------

3. Unmounting

Jab Component DOM se remove ho jata hai.
Function Component:

useEffect(() => {
   return () => {
      console.log("Unmounted");
   };
}, []);

Use Cases

✅ Cleanup
✅ Remove Event Listener
✅ Clear Timer

--------------------------------------------------

🧠 HOC (Higher Order Component)

👉 HOC ek function hota hai jo component ko input leta hai aur enhanced component return karta hai.

Syntax

const EnhancedComponent = HOC(Component);

Use Cases

✅ Authentication

✅ Logging

✅ Permission Handling

✅ Reusable Logic

--------------------------------------------------

2. Component Based Code Splitting

const Chart = lazy(() => import("./Chart"));

👉 Heavy component ko alag load karna.

Examples

✅ Charts

✅ Dashboards

✅ Modals

--------------------------------------------------

3. Dynamic Import

import("./utils/math").then((module) => {
   console.log(module.add(2,3));
});

Use Cases

✅ Conditional Loading

✅ On Demand Features

--------------------------------------------------





🧠 useTransition

👉 React ka performance optimization hook hai.

👉 Heavy state updates ko low priority bana deta hai.

Syntax

const [isPending, startTransition] = useTransition();

Use Cases

✅ Large List Filtering

✅ Heavy Rendering

✅ Complex Search Results

Use Mat Karo

❌ API Calls

❌ Small Lists

Easy Rule

👉 Network Slow → Debounce

👉 Rendering Slow → useTransition

React useTransition
Purpose
Heavy state updates ko low priority bana deta hai taaki UI
 responsive rahe.
Syntax
const [isPending, startTransition] = useTransition();
Kab Use Karein
* Large list filtering (1000s of records)
* Heavy rendering
* Charts, dashboards, reports
* Complex search results
* Heavy tab switching

Example
startTransition(() => {
setFilteredUsers(filteredUsers);
});

Kab Use Nahi Karein
* API calls
* Debouncing
* Small lists
* Simple forms

Debounce vs useTransition
Debounce
Input → API Call
UseTransition
Input → Heavy Filter → Heavy Render
Easy Rule
Network request slow hai → Debounce
React rendering slow hai → useTransition
Goal:
* UI responsive rakhna
* Typing lag remove karna
Easy Rule
Agar problem network request hai → Debounce
Agar problem React rendering hai → useTransition
Agar user typing ke dauran UI lag kar raha hai kyunki bahut data render/filter
ho raha hai → useTransition


--------------------------------------------------
🧠 React Performance Optimization ? kya hia? 
React apps में कभी-कभी UI slow या laggy हो सकता है। इसका main reason होता है:
Unnecessary re-renders, heavy computation, large lists, 
or bad component structure
🔹 1️.se React.memo for Components
🔹 2️.Use useMemo for Expensive Calculations
🔹 3️.Use useCallback for Functions
🔹 4️.Code Splitting + Lazy Loading

Code Splitting क्या है?
Code Splitting का मतलब है कि आपका JavaScript bundle एक साथ नहीं बल्कि छोटे-छोटे 
chunks में load हो।
यह technique initial load fast करने और large applications को optimize करने के लिए
use होती है।
क्यों जरूरी है?
अगर app बहुत बड़ा है → पूरी JS एक साथ load होगी → slow first render
User को वो code चाहिए जो अभी view में है → बाकी code बाद में load कर सकते हैं


🧠 Custom Hook
👉 Custom Hook ek reusable JavaScript function hota hai jo React Hooks ka 
use karta hai.
Rules

1. Name use se start hona chahiye.
2. Hook ke andar dusre hooks use kar sakte hain.

Examples

✅ useDebounce

✅ useFetch

✅ useLocalStorage

Benefits

✅ Reusable Logic

✅ Clean Code

--------------------------------------------------

🧠 useDebounce

👉 User ke action ko delay karne ke liye use hota hai.

👉 Function tab execute hota hai jab user kuch time tak action karna band kar de.

Use Cases

✅ Search Input

✅ API Calls

✅ Auto Complete

Benefits

✅ Less API Requests

✅ Better Performance

--------------------------------------------------

🧠 State Management

👉 Multiple Components ke shared data ko manage karna State Management kehlata hai.

Popular Libraries

✅ Redux

✅ Redux Toolkit

✅ Zustand

✅ Context API

--------------------------------------------------

🧠 React Query (TanStack Query)

👉 React Query ka naya naam TanStack Query hai.

👉 Ye server state management library hai.

Features

✅ API Fetching

✅ Caching

✅ Loading State

✅ Error Handling

✅ Background Refetching

Main Hooks

1. useQuery()

Data Fetch Karne Ke Liye

2. useMutation()

Create / Update / Delete Ke Liye

Benefits

✅ Less Boilerplate

✅ Better Performance

--------------------------------------------------

🧠 React Router

👉 React Application mein navigation handle karne ke liye use hota hai.

Important APIs

loader

👉 Route load hone se pehle data fetch karta hai.

useLoaderData()

👉 Loader ka data access karne ke liye.

useNavigate()

👉 Programmatically navigation karne ke liye.

useNavigation()

👉 Loading state check karne ke liye.

Example

if(navigation.state === "loading"){
   return <h1>Loading...</h1>
}

--------------------------------------------------

🧠 Large List Optimization

👉 Bahut bade data ko ek saath render karna performance ko slow kar sakta hai.

Optimization Techniques

1. Pagination

2. Infinite Scroll

3. React.memo

4. useMemo

5. Virtualization

Libraries

✅ react-window

✅ react-virtualized

--------------------------------------------------

🧠 React 19 New Hooks

1. useActionState()

👉 Form Actions aur Async State Handle Karne Ke Liye.

2. useFormStatus()

👉 Form Submission Status Track Karne Ke Liye.

--------------------------------------------------

🧠 ENV Variables

👉 Environment specific values ko store karne ke liye use hote hain.

Examples

VITE_API_URL=xyz

VITE_SECRET_KEY=abc

Access

import.meta.env.VITE_API_URL

Use Cases

✅ API URLs

✅ Configurations

✅ Environment Specific Values

--------------------------------------------------

🧠 Params vs Props

Props

👉 Parent Component se Child Component ko data pass karne ka tarika.

Params

👉 URL se dynamic data lene ka tarika.

Example

/users/:id

const { id } = useParams();

👉 Params = URL Data

👉 Props = Component Data

==================================================


🧠 React में Keys का महत्व ??
Keys React में unique पहचान होती हैं, जो list के elements को track करने में मदद करती हैं।
अगर Key unique है, React समझ जाता है कि कौन सा element update, delete या add हुआ।
अगर Key नहीं है, React हर element को फिर से render कर देता है, जिससे 
performance slow हो जाती है।
Keys हर element को stable पहचान देती हैं।
इससे user input या state list update होने पर भी lose नहीं होती।
==================================================

 🧠 what is Synthetic Events in react ?
	Matlab jab hum React me onChange, onClick jaise events use karte hain,
	to React browser ke native event ke upar ek wrapper bana deta hai, 
	jise SyntheticBaseEvent kehte hain.
 
	Ye wrapper native event ko directly use karne ke bajay usko wrap karta hai, 
	taaki har browser me event same tarah se kaam kare.
	Iske andar event ka data hota hai (jaise target, type, nativeEvent), 
	lekin onChange ya onClick jaise handlers iske andar nahi hote.
	
React me jo bhi native browser events hote hain (click, change, submit, input, etc.),
unko React SyntheticEvent / SyntheticBaseEvent ke through wrap kar deta hai,
taaki sabhi browsers me same tarah se kaam kare.

==================================================
 🧠 StrictMode :
React में StrictMode एक special wrapper है जो development mode में कुछ potential 
problems को detect करने में मदद करता है।
यह extra checks run करता है ताकि आप future में bugs और unsafe patterns से बच सकें।
सिर्फ development
==================================================

🧠 Conditional Rendering ,Lifting State Up, Prop Drilling , Context API ??
Conditional Rendering
UI ko condition ke basis par show ya hide karna.

Lifting State Up
Shared state ko child components se parent component mein move karna taki
multiple components us state ko access aur update kar saken.

Prop Drilling
Data ko parent se deeply nested child component 
tak props ke through pass karna.

Context API
Props ko har level par pass kiye bina data ko multiple
components ke saath share karne ka React feature.

==================================================
🧠 How can we optimize ract app  ?? 

 
1. Unnecessary Re-renders Kam Karo
sirf jab actual re-render problem ho.
memo
useMemo
useCallback

2. Code Splitting
 route based lazy loading and component based
Poora app ek bundle mein mat bhejo.
const Dashboard = React.lazy(() => import('./Dashboard'));

3. Large Lists ko Virtualize Karo

4. API Calls Optimize Karo
TanStack Query
SWR

5. Bundle Size Check Karo
7. Images Optimize Karo
WebP/AVIF use karo
Lazy load karo
<img loading="lazy" src="image.webp" />
8. Production Build Use Karo
Development build ki performance compare mat karo.
9. React Profiler Use Karo
nstall:
React DevTools
Profiler tab se dekho:
Kaunsa component baar-baar render ho raha hai
Render time kitna hai

==================================================

🧠 How doest useref differ from useState ? 
	React में useRef और useState दोनों ही state को manage करने के लिए use होते हैं,
	लेकिन इनका काम और behavior अलग है।
	
	Difference (फर्क)
	Re-render Triggering
	useState → जब भी इसका value change होता है, component re-render होता है।
	
	useRef → इसका value change होने पर component re-render नहीं होता।
	Usage (उपयोग)
	
	useState → UI में changes दिखाने के लिए। (क्योंकि re-render trigger करता है)
	
	useRef → किसी DOM element का reference store करने या 
	         ऐसी value store करने के लिए जो re-render पर reset न हो।
	
	Data Persistence (value बना रहता है)
	दोनों ही render के बीच value को preserve रखते हैं।
	फर्क बस इतना है कि useState UI को re-render करवाता है, 
	जबकि useRef चुपचाप value update कर देता है।

==================================================



🧠 useState async kyu lagta hai?
useState technically async nahi hai, lekin async jaisa behave karta hai
 kyunki React state updates ko schedule aur batch karta hai.

  const handleClick = () => {
    setCount(1);
    console.log("inside of function", count); // fist click output ==> 0
  };

  console.log("outside", count); ==> 1
  Kai log sochte hain ki setCount async hai. Actually hua ye:

	count = 0
	setCount(1) React ko update schedule karne ke liye bolta hai.
	Current function execution complete hoti hai.
	React re-render karta hai.
	Naye render mein count = 1 milta hai.
	Isliye same function ke andar purani value dikhti hai ===> 0
	
	another example : 
setCount(count + 1);
setCount(count + 1);
setCount(count + 1); ===> 1

Correct approach:
	setCount(prev => prev + 1);
	setCount(prev => prev + 1);
	setCount(prev => prev + 1);


==================================================
🧠 Cleanup function useEffect में क्यों?
Definition: Cleanup function useEffect में return किया जाने वाला function है,
जो component unmount होने या next effect run होने से पहले run होता है।
Purpose: Side effects (subscriptions, timers, event listeners) को clean और memory leak-free रखने के लिए।
 
 Real-world example
 useEffect(() => {
  const id = setInterval(() => {
    console.log("Running...");
  }, 1000);

  return () =>  clearInterval(id);
}, [count]);


Jab count change hoga:
Purana interval remove hoga (cleanup)
Naya interval create hoga (effect)
Agar cleanup na ho, to multiple intervals ek saath chalne lagenge.

 
 
setInterval एक side effect है।
Cleanup function में clearInterval call किया → timer stop होगा जब
component unmount होगा।

इससे memory leaks और unwanted side effects नहीं होंगे।
Other use cases:
Event listeners remove करना → window.addEventListener / removeEventListener
Subscriptions cancel करना → WebSocket, Firebase, API streams
 
Multiple useState calls best practice।
Definition: React में functional components में आप एक से अधिक useState 
hooks use कर सकते हैं।
Purpose: State को logically separate pieces में organize करना, 
ताकि code readable और maintainable रहे।

Use useReducer for complex state:
Agar multiple related state variables हैं और update logic complex है → 
useReducer use करें।
 
Initialization of useState :
Lazy initialization का मतलब है कि useState का initial state value सिर्फ पहली 
बार component mount होने पर ही calculate हो।
Purpose: Expensive calculation या heavy computation को हर render पर avoid करना।
==================================================
🧠 useEffect में dependency array :
Definition: useEffect में dependency array (दूसरा argument) बताता है कि effect
 कब चलना चाहिए।
Purpose: बिना dependency array या गलत dependencies के अनचाहे 
re-renders या infinite loops से बचाना।

useEffect(() => {
  console.log("Count changed:", count);
}, [count]);
Effect हर render पर चलेगा → performance problem / infinite loop हो सकता है।
 
Cleanup function useEffect में क्यों?
Definition: Cleanup function useEffect में return किया जाने वाला function है,
 जो component unmount होने या next effect run होने से पहले run होता है।

Purpose: Side effects (subscriptions, timers, event listeners) को clean 
और memory leak-free रखने के लिए।
 
setInterval एक side effect है।
Cleanup function में clearInterval call किया → timer stop होगा
जब component unmount होगा।

इससे memory leaks और unwanted side effects नहीं होंगे।
Other use cases:
Event listeners remove करना → window.addEventListener / removeEventListener
Subscriptions cancel करना → WebSocket, Firebase, API streams
==================================================
🧠 Higher Order Function (HOF) क्या है ?
JavaScript में Higher Order Function वो function होता है जो:
एक या एक से ज्यादा function को argument (input) के रूप में लेता है
एक नया function return करता है
👉 Simple words में:
 Function जो दूसरे function के साथ काम करता है (लेता है या return करता है) 
 = Higher Order Function
 
const add = (a, b, callback) => {
  let result = a + b;
  let data = 0;
  for (let i = 0; i <= 1000; i++) {
    data += i;
  }
  callback(result + data);
}; 

let ShowData = (data) => {
  console.log(data);
};
add(20, 30, ShowData);
 
function greet(name) {
  return "Hello " + name;
}
function higherOrder(fn, value) {
  return fn(value); // fn को call कर रहा है
}
console.log(higherOrder(greet, "Bhuvan"));  
// Output: Hello Bhuvan
 
Example 2: Function को return करना 
 
function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}
const double = multiplier(2);  // factor = 2
console.log(double(5));        // 10
 
const triple = multiplier(3);  // factor = 3
console.log(triple(5));        // 15
 
Example 3: Array methods (map, filter, reduce) 
JavaScript में map, filter, reduce खुद HOF हैं,
क्योंकि ये function को argument में लेते हैं।

👉 Conclusion:
 Higher Order Function = ऐसा function जो दूसरे function को argument में लेता है 
 या return करता है।
 Common examples: map, filter, reduce, forEach, setTimeout, addEventListener।
 
Why Important? (क्यों ज़रूरी हैं)
Code reusable और readable बनता है।
Functional programming concepts को implement करने में मदद करता है।
Loops लिखने की ज़रूरत कम हो जाती है।
 
⚛️ React में Pure Component क्या होता है?
Pure Component React में ऐसा component होता है जो sirf tab re-render होता है 
jab uske props या state change hote हैं।

इसका मतलब — अगर data same है, तो React उसे दोबारा render नहीं करेगा।
इससे आपका app fast और efficient बनता है ⚡

⚙️ कैसे काम करता है
PureComponent React में अपने आप shouldComponentUpdate() method use करता है
और props व state का shallow comparison करता है।
मतलब — अगर पुराने और नए props/state same हैं, तो दोबारा render नहीं होगा।
 
1. Ref क्या होता है (What is Ref)?
ref का मतलब है Reference —
यह React में किसी DOM element या किसी React component का direct reference
(यानी सीधा link) होता है।
मतलब:
ref की मदद से हम किसी HTML element (जैसे input, div, button) को directly access
 कर सकते हैं — जैसे उसका value, focus, height, scroll आदि।
 
4. क्या हम ref को props के रूप में पास कर सकते हैं?

⚠️ सीधे नहीं!
क्योंकि ref React का special prop है — यह automatically handle होता है।
लेकिन अगर हमें किसी child component को ref देना है,

import { useRef } from 'react';
import ChildButton from './ChildButton';
 
const ParentCom = () => {
  const username = useRef();
  const password = useRef();
 
  const handleSubmitForm = (e) => {
    e.preventDefault();
    let name = username.current.value;
    let pass = password.current.value;
 
    console.log(name, pass);
  };
 
  return (
    <>
      <form onSubmit={handleSubmitForm}>
        <ChildButton lable="username" type="text" ref={username} />
        <ChildButton lable="passwrod" type="password" ref={password} />
        <button type="submit"> Submit </button>
      </form>
    </>
  );
};
 
export default ParentCom;
 
const ChildButton = ({ ref, lable, type }) => {
  return (
    <>
      <div>
        <label htmlFor={lable}> {lable} </label>
        <input type={type} ref={ref} />
      </div>
    </>
  );
};
 
export default ChildButton;



==================================================

🧠 New Hooks & APIs in React 19
	Some of the most important React 19 features and hooks are useActionState,
	useFormStatus, useOptimistic, and Actions for form handling.
	Note: useTransition is not new in React 19. It was introduced earlier
	in React 18. The truly new React 19 hooks are things like useActionState, useFormStatus, useOptimistic, and use().
 
 // useActionState
 // useFormStatus
 
==================================================
🧠 How To Clear useMemo Value (Unmounting Case) ??
Actually pura statement ye hona chahiye:
Array/Object/Function ka reference stable hona chahiye. Agar har render 
par naya reference create ho raha hai to React.memo ka fayda nahi milega.


"useMemo किसी value को cache करता है और केवल तभी दुबारा calculate करता है 
जब उसकी dependencies बदलें; cache साफ़ करने के लिए किसी dependency (
जैसे dummy state या data reference) को बदलें।"
 ==================================================
 🧠 What is AbortController?
👉 AbortController is a built-in Web API (browser API)
👉 It is NOT a normal JavaScript function, but part of the browser environment
👉  AbortController is used to cancel asynchronous operations like API requests (fetch).
 ==================================================
 
🧠 When NOT to use React.memo?

React.memo should not be used everywhere. It is useful only when a component re-renders
frequently with the same props and the re-render is expensive. Using React.memo unnecessarily 
can add comparison overhead and sometimes reduce performance instead of improving it.

 ==================================================
🧠 Optimize images and fonts?

Images aur fonts optimize karna performance improve karne aur Core Web Vitals ko better 
banane ke liye important hai.

1. Use modern formats

 ==> JPEG/PNG ki jagah WebP ya AVIF use karna.

2. Compress images

Image size reduce karna without noticeable quality loss.

3. Responsive images

Different screen sizes ke liye different image sizes serve karna.
<img src="small.webp" srcset="small.webp 480w, large.webp 1080w" />

4. Lazy Loading
Images ko tab load karna jab user unke paas scroll kare.
<img loading="lazy" src="image.webp" />

 ==================================================
Debounce vs throttle? example 

debounce ===> search 
throttle ==> live chat on utube 

===============================
what is ci and cd pipeline ?

CI/CD Pipeline Kya Hai?

CI = Continuous Integration
CD = Continuous Delivery / Continuous Deployment

CI/CD ek automated process hai jo code ko build, test, aur deploy karta h

. Continuous Integration (CI)

Maan lo team mein 10 developers hain.

Har developer code push karta hai:

Developer
    ↓
GitHub
    ↓
Build
    ↓
Tests
    ↓
Pass/Fail

CI ensure karta hai ki:

Code compile ho raha hai
Unit tests pass ho rahe hain
Existing functionality break nahi hui

git push
↓
GitHub Actions trigger
↓
npm install
↓
npm test
↓
npm run build
↓
Success

Agar test fail ho: => Deployment stop

2. Continuous Delivery (CD)
CI ke baad code automatically deploy-ready ho jata hai.
Code Push
↓
Build
↓
Test
↓
Ready for Production
Lekin production deployment ke liye human approval lag sakta hai.

3. Continuous Deployment
Yahan approval bhi nahi.
Code Push
↓
Build
↓
Test
↓
Deploy Automatically
Successful test ke baad code seedha production mein chala jata hai.

Real React Example

Maan lo React app hai:

Developer
↓
Push Code
↓
GitHub
↓
GitHub Actions
↓
npm install
↓
npm run test
↓
npm run build
↓
Deploy to Vercel/AWS

Yahi CI/CD pipeline hai.

CI (Continuous Integration) is the practice of automatically building 
and testing code whenever developers push changes. 

CD (Continuous Delivery/Deployment) automates the release process so 
that tested code can be deployed to staging or production 
with minimal or no manual intervention. A CI/CD pipeline helps
teams deliver software faster,
more reliably, and with fewer bugs.

 ==================================================

1. Reconciliation
2. Virtual DOM
3. Lifecycle
4. HOC
5. Code Splitting
6. React.memo
7. useMemo
8. useCallback
9. useTransition
10. Custom Hooks
11. React Query
12. React Router
13. State Management
14. Automatic Batching
15. Large List Optimization
16. React 19 Hooks
17. ENV Variables
18. Params vs Props

==================================================