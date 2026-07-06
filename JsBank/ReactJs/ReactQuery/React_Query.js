
importans topicks ::

1.staleTime  => 5 second ka time diya to 5 second bad data stale mana
                 jaayega , 5 second bad jab tak page refersh aur 
				 windo change etc nahi hoga new api call tab tak ni hogi
				 
2.gcTime     => data a cache kitni der tak rehega , like componet
				unmount hone k bad bhi data cache rahega lekin 
				ek time limit tak

3.refetchInterval  => auto api call kitne antral mein karni hia
					agar time 1 second diya to har 1 second mein 
					 khud se api call ho jaayegi.
			==> jab tak data stale nahi hai tab tak api call nhi hogi
				Isliye 1.staleTime yahan hamesh 0 hota hai.
					 


default tieme(Garbage Collection Time) : 5 minute

I am taking Example like I am seeing any site comment 
so that comment data I fetched by used  React Query 
and the default Garbage Collection tieme is : 5 minute

if some commented on page how can see latest comment on that page
so behind that React Query follow one thing you will get the data 
instant from cache and behind that after a second you will get the 
updated data from server.

first  ==> cahche Data
after few second if data has been updated then will get updated 
data from server.


first it will display the cache Data
and paralaly it will check the server has updated data 
then will display the updated data from server 

// imports
1.Garbage Collection Time vs staleTime

2.staleTime =>
Data kitni der tak fresh mana jayega
Fresh data par refetch nahi hota
User ko data refresh karne ka control deta hai

gcTime (Garbage Collection Time)
Unused query kitni der cache mein rahegi
Query delete hone se pehle ka wait time
Memory cleanup ka control deta hai


useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  staleTime: 10000, // 10 sec
  gcTime: 60000,    // 60 sec
})

0 - 10 sec
Data fresh hai.
Window focus ya component remount par refetch nahi hoga.

10 sec ke baad
	Data stale ho gaya.
	Ab React Query background mein refetch kar sakta hai.'

		   Component unmount ho gaya
		   Query cache mein rahegi.
				   ⬇️
		60 sec tak koi component use nahi karta
		==> Query cache se remove ho jayegi.
		   Is process ko Garbage Collection kehte hain.


Easy way yaad rakho
staleTime = "Data kab purana maana jaye?"
gcTime = "Purana data cache se kab delete kiya jaye?"


staleTime ==> agar stalTime 5 second diya hai to 
5 second bad api khud se call nahi hogi tab tak page
refresh nahi hota , windo tab change nahi hota etc.

auto refrsh to kewal 1.refetchInterval se hi hota hai


3.refetchInterval in React Query ::
refetchInterval ka use automatic polling ke liye hota hai.
Matlab React Query har specified interval ke baad API ko dubara call karega.
useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  refetchInterval: 5000,
})


React Query (TanStack Query) ka flow yaad rakhne ke liye 
ye important steps hain:

1. Setup Query Client
const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>

2. Data Fetching → useQuery
const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  
  // optinal
	staleTime: 10000, // 10 sec
	gcTime: 60000,    // 60 sec
  
});

2. Data Fetching → useQuery

const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
});

3. Data Updating → useMutation
const mutation = useMutation({
  mutationFn: createUser,
});

Used for:

POST
PUT
PATCH
DELETE
4. Invalidate Queries (Refetch)

Mutation ke baad fresh data lane ke liye:

const queryClient = useQueryClient();

queryClient.invalidateQueries({
  queryKey: ['users'],
});
5. Loading & Error States
if (isLoading) return <p>Loading...</p>;

if (error) return <p>Error...</p>;
6. Caching
staleTime: 10000
Data 10 sec tak fresh rahega.
Refetch nahi hoga.
7. Garbage Collection
gcTime: 60000
Unused query 60 sec baad cache se remove.
8. Background Refetch

Default behavior:

Window focus
Network reconnect
Component remount

par React Query data refresh kar sakta hai.

Interview ke liye 8 keywords yaad rakho:
QueryClient
QueryClientProvider
useQuery
queryKey
queryFn
useMutation
invalidateQueries
staleTime & gcTime

gcTime (purana naam cacheTime) ki default value ??
300,000 milliseconds = 5 minutes


staleTime ki default value ??
staleTime: 0


=========================
there is main two staage 

1. Queries (Data Fetch Karna)
Server se data read/get karne ke liye.

Examples:
Users list lana
Products list lana
User profile fetch karna
Dashboard data fetch karna

2. Mutations (Data Change Karna)\
Server par data create/update/delete karne ke liye.

Examples:
User create karna
Profile update karna
Product delete karna
Login request bhejna


==> importans point 

==> QueryClient ,useQuery,staleTime	

staleTime Kya Hai?
staleTime batata hai ki fetched data kitni der tak fresh 
(naya) maana jayega.

staleTime: 0

Matlab data fetch hote hi React Query use stale (purana) maan
leti hai aur zarurat padne par refetch kar sakti hai.

const { data } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  staleTime: 60000 // 1 minute
});


Yahaan:
Data fetch hua
Agle 1 minute tak data fresh maana jayega
1 minute ke andar React Query unnecessary API call nahi karegi

Stale queries are refreshed automatically in the background =>
Ab agar user:
Browser tab par wapas aaye (window focus)
Component dobara mount ho
Network reconnect ho

ReactQuery background mein API call kar sakti hai.

Kya hota hai user ko?
Purana data turant dikhai deta hai.
Background mein API call chalti hai.
Naya data aate hi UI update ho jaata hai.

Isliye user ko loading screen kam dikhai deti hai aur 
app fast feel hoti hai.




1. React Query Kya Hai?
React Query (ab TanStack Query) ek library hai jo React application
mein server se aane wale data ko manage karne ke liye use hoti hai.

React Query API se data lane, cache karne, update karne aur
 synchronize karne ka kaam karti hai.

Agar aap React mein API call karte hain, to React Query aapka 
bahut saara code aur headache kam kar deti hai.

2. React Query Ki Zarurat Kyu Padi?
Maan lijiye aapko users ki list API se laani hai.

Normal React mein:
Ab aapko handle karna padega:

Loading
Error
Retry
Refetch
Cache
Refresh

Ye sab code aapko khud likhna padega.
React Query ye sab automatically karta hai.

3. React Query Kya Solve Karti Hai?
	Problem 1: Loading State
	
	
	Problem 1: Loading State
	Problem 2: Error Handling
	Problem 3: Caching
	Problem 4: Auto Refetch
	User tab change karke wapas aaye:
	React Query automatically fresh data le sakti hai.
	
	4. Installation
	npm install @tanstack/react-query
	
	5. Setup
	import { QueryClient } from '@tanstack/react-query';
	const queryClient = new QueryClient();
	
	Step 2
	import { QueryClientProvider } from '@tanstack/react-query';
	<QueryClientProvider client={queryClient}>
		<App />
	</QueryClientProvider>
	

	6. useQuery
	
	Sabse important hook.
	Data fetch karne ke liye.
	import { useQuery } from '@tanstack/react-query';
	
	const { data } = useQuery({
	queryKey: ['users'],
	queryFn: fetchUsers
	});
	
	queryKey Kya Hai? ['users']
	
	Ye cache ka unique naam hai.
	React Query is naam se data store karegi.
	Example:
	['users']
	['products']
	['orders']
	
	queryFn Kya Hai?
	API call function.
	const fetchUsers = async () => {
		const res = await fetch('/api/users');
		return res.json();
	};
	
	7. Complete Example
	
	const fetchUsers = async () => {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/users'
  );

  return response.json();
};

function Users() {

  const {
    data,
    isLoading,
    error
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  });

  if (isLoading)
    return <h1>Loading...</h1>;

  if (error)
    return <h1>Error...</h1>;

  return (
    <div>
      {data.map(user => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
    </div>
  );
}

8. Cache Kya Hai?
React Query data ko memory mein save karti hai.

API
 ↓
React Query Cache
 ↓
Component

Agle request mein:

Cache
 ↓
Component

API hit nahi hogi.

Performance improve hoti hai.


9. Refetch

Manual refresh.

const {
  data,
  refetch
} = useQuery(...);

Button:

<button onClick={refetch}>
 Refresh
</button>

10. Mutation

Create / Update / Delete

Iske liye:

useMutation()

Use hota hai.

Example

import { useMutation } from '@tanstack/react-query';
const mutation = useMutation({
  mutationFn: (newUser) =>
    fetch('/users', {
      method: 'POST',
      body: JSON.stringify(newUser)
    })
});

Call:

mutation.mutate({
  name: 'Rashi'
});
11. POST Request
const addUser = async (user) => {

  const response = await fetch(
    '/users',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(user)
    }
  );

  return response.json();
};
12. Update Data
useMutation({
  mutationFn: updateUser
})
13. Delete Data
useMutation({
  mutationFn: deleteUser
})
14. Query Invalidation

Bahut important interview topic.

User create hua.

Users list refresh karni hai.

queryClient.invalidateQueries({
  queryKey: ['users']
});

React Query users API dobara call karegi.

Fresh data aa jayega.

15. Pagination

Example:

const {
  data
} = useQuery({
  queryKey: ['users', page],
  queryFn: () => getUsers(page)
});

Page change hone par new data.

16. Infinite Scroll

Instagram style.

useInfiniteQuery()

Use hota hai.

17. Interview Questions
React Query Kya Hai?

Server state management library.

Redux Aur React Query Mein Difference?

Redux:

Client State

React Query:

Server State
Query Key Kya Hai?

Unique cache identifier.

useQuery Kya Karta Hai?

GET requests.

useMutation Kya Karta Hai?

POST
PUT
PATCH
DELETE

invalidateQueries Kya Hai?

Cache refresh karna.

Real Project Flow
Login
useMutation()
User List
useQuery()
Add User
useMutation()
Refresh List
invalidateQueries()
Job Perspective (2026)

Agar aap ye stack seekh lete hain:

JavaScript
TypeScript
React
Next.js
TanStack Query
REST APIs
Git/GitHub