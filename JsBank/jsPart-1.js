 JavaScript & React Interview Notes

 1. Find Missing Number from Array

js
let arr = [1, 3, 4, 6];

for (let i = 1; i <= 6; i++) {
  if (!arr.includes(i)) {
    console.log(i);
  }
}




 2. String Character Count Compression (a3s4)

Input:

js
const str = "aaassss";


Output:

js
a3s4


js
let obj = {};

for (let char of str) {
  obj[char] = (obj[char] || 0) + 1;
}

let result = "";

for (let key in obj) {
  result += key + obj[key];
}

console.log(result);




 3. Find Two Arrays Are Equal Or Not

js
let arr1 = [1,2,3,4,5];
let arr2 = [1,2,3,4,5];

let result =
  arr1.length === arr2.length &&
  arr1.every((num,index)=>num===arr2[index]);

console.log(result);




 4. Find Unique Values From Array

js
let arr = [1,2,1,2,3,4,5,4,5];

let result = arr.filter(
  (val,index)=>arr.indexOf(val)===index
);

console.log(result);


 Unique Fruits

js
let fruits = ['apple','banana','apple','orange'];

let unique = fruits.filter(
  (item,index)=>fruits.indexOf(item)===index
);

console.log(unique);




 5. Flatten Nested Array

js
const nested = [1,[2,[3,[4,5]]],6];

function flatten(arr){
  let result=[];

  for(let item of arr){
    if(Array.isArray(item)){
      result=result.concat(flatten(item));
    }else{
      result.push(item);
    }
  }

  return result;
}

console.log(flatten(nested));




 6. Find Common Numbers From Three Arrays

js
let arr1 = [1,7,10,20,30];
let arr2 = [7,13,15,20];
let arr3 = [7,15,20];

let result = arr1.filter(
 num => arr2.includes(num) && arr3.includes(num)
);

console.log(result);




 7. First Non-Repeating Character

js
let str = "adereadf";

let obj = {};

for(let char of str){
 obj[char]=(obj[char]||0)+1;
}

for(let char of str){
 if(obj[char]===1){
   console.log(char);
   break;
 }
}




 8. Second Non-Repeating Character

js
function nonRepeating(str){
 let obj={};

 for(let char of str){
   obj[char]=(obj[char]||0)+1;
 }

 let result=[];

 for(let char of str){
   if(obj[char]===1){
     result.push(char);
   }
 }

 return result[1] || null;
}

console.log(nonRepeating("adereadf"));




 9. Count Pairs Equal To Target

Input:

js
arr=[3,2,5,-5,11,4]
target=7


Output:

js
2


js
function getPairs(arr,target){
 let count=0;
 let set=new Set();

 for(let num of arr){
   let diff=target-num;

   if(set.has(diff)){
     count++;
   }

   set.add(num);
 }

 return count;
}

console.log(getPairs(arr,7));




 10. Check String Has All Unique Characters

js
function checkUnique(str){
 let obj={};

 for(let char of str){
   if(obj[char]){
     return false;
   }

   obj[char]=true;
 }

 return true;
}




 11. Return Index Of First Unique Character

js
function findUnique(str){
 let obj={};

 for(let char of str){
   obj[char]=(obj[char]||0)+1;
 }

 for(let char of str){
   if(obj[char]===1){
     return str.indexOf(char);
   }
 }
}




 12. First Repeating Character

js
function firstRepeating(str){
 let obj={};

 for(let char of str){
   obj[char]=(obj[char]||0)+1;
 }

 for(let char of str){
   if(obj[char]>1){
     return char;
   }
 }

 return null;
}




 13. Reverse String Without reverse()

js
let str='bhuvan chander';

let result=str
.split('')
.reduce((rev,char)=>char+rev,'');

console.log(result);




 14. Deep Clone Object

js
const obj={
 name:'Bhuvan',
 address:{
  city:'Delhi'
 }
};

let clonedObj=
JSON.parse(JSON.stringify(obj));

clonedObj.address.city='Mumbai';

console.log(obj.address.city);
console.log(clonedObj.address.city);




 15. Filter Object Keys Based On Condition

js
const obj={
 a:5,
 b:12,
 c:8,
 d:20
};

let newObj={};

for(let key in obj){
 if(obj[key]>10){
   newObj[key]=obj[key];
 }
}

console.log(newObj);




 16. Polyfill Of Map

js
function myMap(callback,arr){
 let result=[];

 for(let i=0;i<arr.length;i++){
   result.push(
    callback(arr[i],i,arr)
   );
 }

 return result;
}




 17. Polyfill Of Filter

js
function myFilter(callback,arr){
 let result=[];

 for(let i=0;i<arr.length;i++){
   if(callback(arr[i],i,arr)){
     result.push(arr[i]);
   }
 }

 return result;
}




 18. Count Occurrences In Array

js
const arr=['a','b','a','c','b','a'];

let obj={};

for(let char of arr){
 obj[char]=(obj[char]||0)+1;
}

console.log(obj);




 19. Pure Function Vs Impure Function

 Pure

js
function add(a,b){
 return a+b;
}


 Impure

js
let count=0;

function add(num){
 count+=num;
 return count;
}




 20. Double NOT (!!)

js
!!true
!!false
!!0
!!1
!!''
!!'hello'


Converts any value into Boolean.



 21. Longest Word From String

js
let str='padding margin reactrouterdom fetchmethods';

function longestWord(str){
 return str
 .split(' ')
 .sort((a,b)=>b.length-a.length)[0];
}




 22. Capitalize First Letter Of Words

js
let str='react router dom';

let result=str
.split(' ')
.map(
 word=>word[0].toUpperCase()+word.slice(1)
);

console.log(result);




 23. ES6 Features

1. let
2. const
3. Arrow Functions
4. Template Literals
5. Default Parameters
6. Destructuring
7. Spread Operator
8. Rest Operator
9. Classes
10. Promises
11. Modules
12. for...of
13. Optional Chaining



 24. Nullish Coalescing (??)

js
let name;

let result =
 name ?? 'value is not there';

console.log(result);


Works only for:

* null
* undefined



 25. Reverse Number

js
function reverseNumber(num){
 return Number(
   num.toString()
   .split('')
   .reverse()
   .join('')
 );
}




 26. Character Frequency

js
function getCount(str){
 let obj={};

 for(let char of str){
   obj[char]=(obj[char]||0)+1;
 }

 return obj;
}




 27. Array Element Frequency

js
function getArr(arr){
 let obj={};

 for(let num of arr){
   obj[num]=(obj[num]||0)+1;
 }

 return obj;
}




 28. Reverse String (Different Ways)

 Complete Reverse

js
rednahc navuhb


 Reverse Words Order

js
navuhb rednahc


 Keep Words Same Order

js
chander bhuvan




 29. Palindrome Check

js
function checkPalindrome(str){
 let reverse=str
 .trim()
 .toLowerCase()
 .split('')
 .reverse()
 .join('');

 return reverse===
 str.trim().toLowerCase();
}




 30. Closure Counter Example

js
function getCounter(){
 let count=0;

 return {
  increment(){
    return ++count;
  },

  decrement(){
    return --count;
  },

  getCount(){
    return count;
  }
 };
}




 31. Reverse Array Without reverse()

js
const arr=[1,2,3,4];

const result=[];

for(let i=arr.length-1;i>=0;i--){
 result.push(arr[i]);
}




 32. Find Maximum Number

js
let arr=[8,9,10,20,50];

let max=
arr.sort((a,b)=>b-a)[0];




 33. Average Of Array

js
let arr=[10,20,30,40];

let avg=
arr.reduce(
 (acc,curr)=>acc+curr,0
)/arr.length;




 34. Sum Of Digits

js
let num=123456;

let sum=num
.toString()
.split('')
.map(Number)
.reduce((acc,curr)=>acc+curr,0);




 35. Find Vowels

js
function vowels(str){
 return str
 .split('')
 .filter(
  char=>"aeiou".includes(
   char.toLowerCase()
  )
 );
}




 36. Check StartsWith

js
function matchStr(str1,str2){
 return str1
 .toLowerCase()
 .startsWith(
   str2.toLowerCase()
 );
}




 37. Array Indexing

 First Index

js
arr.indexOf(50)


 Second Index

js
let first=arr.indexOf(50);

let second=
arr.indexOf(50,first+1);


 Last Element

js
arr[arr.length-1]




 38. Swap Two Variables

js
[a,b]=[b,a];




 39. Sort Alphabetically

js
const fruits=[
 'Banana',
 'apple',
 'Mango'
];

fruits.sort(
 (a,b)=>a.localeCompare(b)
);




 40. Output Of let vs var

 let

js
0 1 2 3 4 5 6 7 8 9


 var

js
10 10 10 10 10 10 10 10 10 10




 41. Prototype & Prototype Inheritance

Prototype:

Every object has a hidden object from which it can inherit methods and properties.

Prototype Inheritance:

One object accesses properties/methods of another object via prototype chain.



 42. call(), apply(), bind()

 call

js
obj.info.call(obj1,'Delhi','India');


 apply

js
obj.info.apply(obj1,['Delhi','India']);


 bind

js
let result=
obj.info.bind(obj1,'Delhi','India');

result();




 43. this Keyword

this refers to the object that is executing the current function.

Arrow functions do not create their own this.

They inherit this from parent scope.



 44. Event Delegation

Handle child events from parent element.

Benefits:

* Less memory usage
* Dynamic elements supported
* Better performance



 45. Even And Odd Numbers

js
let even=
arr.filter(num=>num%2===0);

let odd=
arr.filter(num=>num%2!==0);




 46. Group Objects By Property

js
let result=
fruits.reduce((acc,fruit)=>{

 if(!acc[fruit.type]){
   acc[fruit.type]=[];
 }

 acc[fruit.type].push(
  fruit.name
 );

 return acc;

},{});




 47. Check Object Is Empty

js
Object.keys(obj).length===0




 48. Object Keys And Values

js
Object.keys(obj)

Object.values(obj)




 49. Object.freeze() vs Object.seal()

 seal

* Cannot add property
* Cannot delete property
* Can update existing property

 freeze

* Cannot add property
* Cannot delete property
* Cannot update property



 50. slice() vs splice()

 slice()

* Returns copy
* Does not modify original

 splice()

* Modifies original array
* Add / Remove / Replace elements



 51. Currying

js
function add(a){
 return function(b){
   return a+b;
 };
}

add(2)(5);




 52. Event Loop

Priority:

1. Call Stack
2. Microtask Queue (Promises)
3. Callback Queue (setTimeout)

Output:

js
console.log("A");

setTimeout(()=>{
 console.log("B");
},0);

Promise.resolve().then(()=>{
 console.log("C");
});

console.log("D");


Output:

js
A
D
C
B




 53. Second Largest Number

js
const arr=[10,10,20,20,15];

let uniq=
[...new Set(arr)]
.sort((a,b)=>b-a);

console.log(uniq[1]);




 54. Move All Zeros To End

js
const arr=[0,1,0,3,12];

let numbers=
arr.filter(num=>num!==0);

let zeros=
arr.filter(num=>num===0);

console.log(
 [...numbers,...zeros]
);




 55. AbortController

Used to cancel API requests.

js
const controller=
new AbortController();

fetch(url,{
 signal:controller.signal
});

controller.abort();




 56. XSS vs CSRF

 XSS

Inject malicious JavaScript into browser.

 CSRF

Force logged-in user to perform actions without consent.



 57. ES5 vs ES6

ES6 adds:

* let
* const
* arrow functions
* classes
* promises
* modules
* destructuring
* spread operator



 58. React Lifecycle

Class Components:

* componentDidMount
* componentDidUpdate
* componentWillUnmount

Functional Components:

* useEffect



 59. Class Component vs Functional Component

 Class

* Uses class
* Uses lifecycle methods
* Uses this

 Functional

* Uses Hooks
* Less boilerplate
* Modern approach



 60. Class, Object, Constructor & Extends

 Class

Blueprint for creating objects.

 Object

Instance created from class.

 Constructor

Runs automatically when object is created.

 Extends

Used for inheritance.



 61. Set In JavaScript

* Stores unique values
* add()
* has()
* delete()



 62. Map In JavaScript

* Stores key-value pairs
* Any datatype can be key
* set()
* get()
* has()



 63. Promise Methods

 Promise.all()

Returns all resolved values.

 Promise.allSettled()

Returns success + failure results.

 Promise.race()

Returns first settled promise.

 Promise.any()

Returns first successful promise.



 64. Prime Number

js
function isPrime(num){

 if(num<=1) return false;

 for(let i=2;i<num;i++){
   if(num%i===0){
     return false;
   }
 }

 return true;
}




 65. Factorial

js
function factorial(n){

 let result=1;

 for(let i=1;i<=n;i++){
   result*=i;
 }

 return result;
}

