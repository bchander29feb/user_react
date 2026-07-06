1. create react routing and add lazy loding here ??
2. create debounce with AbortController  ??
3. create dynamic form  ??
4. create form with validation and post mehod  ??
5. create server side paginatoin  ??
6. create accrodion  ??
7. create Cascading  ??
8. create Reusable Button , Input, and Modal popup ??
9. create search filter with useTransition hook ?
10. create useFeth hook also ??
11. complete authentication with HttpOnly Cookie ??

//// ====>  notes 

React useTransition
Purpose
Heavy state updates ko low priority bana deta hai taaki UI responsive rahe.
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
