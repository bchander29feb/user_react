1. find two array are equal or not ?
let arr1 = [1, 2, 3, 4, 5, 6, 7, 8];
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8];

2. find unique value form array ?
let arr = [1, 2, 1, 2, 3, 4, 5, 4, 5, 6, 8, 9, 8, 11, 3, 12, 13, 14];
function getUni(num) {
  let result = num.filter((val, index) => num.indexOf(val) === index);
  return result;
}
console.log(getUni(arr));
2.1 find unique fruits 
let strArr = ['apple', 'banana', 'apple', 'orange', 'banana', 'mango'];
let uniquefruits = strArr.filter(
  (fruites, index) => strArr.indexOf(fruites) === index
);

console.log(uniquefruits);
 

3. how can we merge nested array ?
const nested = [1, [2, [3, [4, 5]]], 6];
console.log(flatten(nested)); // [1, 2, 3, 4, 5, 6]
 
function test(num) {
  let result = [];
 
  for (let item of num) {
    if (Array.isArray(item)) {
      result = result.concat(flatten(item));
    } else {
      result.push(item);
    }
  }
 
  return result;
}
 
console.log(test(nested));


4. find the common number form three ?
let arr1 = [1, 7, 10, 20, 30];
let arr2 = [7, 13, 15, 20];
let arr3 = [7, 15, 20];
 
let arr1 = [1, 7, 10, 20, 30];
let arr2 = [7, 13, 15, 20];
let arr3 = [7, 15, 20];


5. find non repeating string charector here ?
let str = 'adereadf';
function nonrepeat(sts) {
  let obj = {};
  for (let char of sts) {
    obj[char] = (obj[char] || 0) + 1;
  }

  for (let key of sts) {
    if (obj[key] === 1) {
      return key;
    }
  }
}

console.log(nonrepeat(str));

6.How many pairs are there ??
Input:
arr = [3, 2, 5, -5, 11, 4]
target = 7
Output:
2

let arr = [3, 2, 5, -5, 11, 4];
function getPairs(arrs, target) {
  let count = 0;
  let set = new Set();

  for (let nums of arr) {
    let diff = target - nums;

    if (set.has(diff)) {
      count++;
    }

    set.add(nums);
  }

  return count;
}

console.log(getPairs(arr, 7));

7.Determine if a string has all unique
 characters.?

let str = 'abcde';
function checkquni(strs) {
  let obj = {};
  for (let char of strs) {
    if (obj[char]) {
      return false;
    } else {
      obj[char] = true;
    }
  }

  return true;
}

console.log(checkquni(str));


8.Find the first non-repeating character in a string.??

function nonRepeating(strs) {
  let obj = {};

  for (let char of strs) {
    obj[char] = (obj[char] || 0) + 1;
  }

  for (let char of strs) {
    if (obj[char] === 1) {
      return char;
    }
  }

  return null;
}

console.log(nonRepeating('leetcode'));

9.Return the index of the first unique character. ?
function uniqueChar(strs) {
  let obj = {};
  for (let char of strs) {
    obj[char] = (obj[char] || 0) + 1;
  }
  for (let i = 0; i < strs.length; i++) {
    if (obj[strs[i]] === 1) {
      return i;
    }
  }

  return -1;
}

console.log(uniqueChar('aabbcdef'));



10.Find the first repeating character in a string. ?? 

function firstRepating(str) {
  let obj = {};

  for (let char of str) {
    if (obj[char]) {
      return char;
    } else {
      obj[char] = 1;
    }
  }

  return null;
}

console.log(firstRepating('abcdd'));

11. Reverse character without using inbuild method ??
let str = 'bhuvan chander';
let result = str
  .split('')
  .reduce((rev, char) => char + '' + rev, '')
  .trim();
console.log(result);



// Object Manipulation

12.❓ Question: Deep Clone an Object (Handle Nested Objects)

const obj = {
  name: 'Bhuvan',
  address: {
    city: 'Delhi',
  },
};

let clonedObj = JSON.parse(JSON.stringify(obj));
clonedObj.address.city = 'Mumbai';
console.log(obj.address.city);
console.log(clonedObj.address.city);

const obj1 = {
  a: 1,
  b: [2, 3],
  c: {
    d: 4,
  },
};

let clonedObj1 = JSON.parse(JSON.stringify(obj1));

obj1.c.d = 10;
clonedObj1.c.d = 20;
console.log(obj1.c.d);
console.log(clonedObj1.c.d);


13.❓ Question: Filter Object Keys Based on Condition ??
const obj = {
  a: 5,
  b: 12,
  c: 8,
  d: 20
};

Output:
{
  b: 12,
  d: 20
}
const obj = {
  a: 5,
  b: 12,
  c: 8,
  d: 20,
};
let newObj = {};
for (let keys in obj) {
  if (obj[keys] > 10) {
    newObj[keys] = obj[keys];
  }
}

console.log(newObj);

Implement map, filter, reduce manually ?? create pollyfil for all  

pollyfill kya hota hia ??
Polyfill ek custom implementation hota hai
jo hum kisi JavaScript method ka banate 
hain agar wo browser me supported nahi hai. 
Jaise Array.prototype.map ka polyfill hum
loop use karke implement kar sakte hain.


map ===>

function mymap(callback, arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}

let arr = [1, 2, 3, 4, 5, 6, 7];
let arrResult = mymap((number) => number * 2, arr);
console.log(arrResult);

=====filter =>

function myfilter(callback, arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }
  return result;
}
let arr = [2, 4, 5, 6, 7];
let filterResult = myfilter((numbers) => numbers > 5, arr);
console.log(filterResult);



14.❓ Question: Count Occurrences using 
const arr = ['a', 'b', 'a', 'c', 'b', 'a'];
✅ Output:
{
  a: 3,
  b: 2,
  c: 1
}

solution ==>
const arr = ['a', 'b', 'a', 'c', 'b', 'a'];
function objConvert(arrs) {
  let obj = {};
  for (let char of arrs) {
    if (obj[char]) {
      obj[char]++;
    } else {
      obj[char] = 1;
    }
  }

  return obj;
}
console.log(objConvert(arr));



15.Make function pure vs impure (explain with example)
🧠 1. Pure Function
👉 Same input → hamesha same output
👉 Koi external data change nahi karta (no side effects)

function add(a, b) {
  return a + b;
}

add(2, 3); // 5
add(2, 3); // 5 (same result always)

❌ 2. Impure Function

👉 Output depend karta hai external state pe
👉 Ya function bahar ki cheez modify karta hai

let total = 0;
function add(num) {
  total += num;
  return total;
}
add(5); // 5
add(5); // 10 ❌ (same input, different output)

.16 find how many  pairs can make ??
Input: arr = [3, 2, 5, -5, 11, 4]
target = 7
Output:
2

function getPairs(arr, target) {
  let count = 0;
  let set = new Set();
  for (let num of arr) {
    let diff = target - num;
    if (set.has(diff)) {
      count++;
    }
    set.add(num);
  }

  return count;
}

console.log(getPairs([3, 2, 5, -5, 11, 4], 7));

17. what did double not !! ?? !! (Double NOT) ??
ans =>  Kisi bhi value ko actual boolean (true / false) 
me convert karta hai

!!true  =>       // true
!!false =>      // false
!!0     =>      // false
!!1     =>     // true
!!''    =>      // false
!!'hello' =>    // true

18. Find the loges words from here on web dev ? 
 let str = "padding margin str reactrouterdom fetchmethods"
 
let str = 'padding margin str reactrouterdom fetchmethods';
function longesword(strs) {
let result = strs.split(' ').sort((a, b) => b.length - a.length);
return result[0];
}
console.log(longesword(str));

19. how to convert fist letter to upper case form array ?
let str = 'react rounter dom'
let result = str
.split(' ')
.map((words) => words[0].toUpperCase() + words.slice(1));
console.log(result);

with indexing ==>
 let str = 'react rounter dom';

let result1 = str.split(' ').map((words, index) => {
  if (index === 0) return words;
  return words.charAt(0).toUpperCase() + words.slice(1);
});
console.log(result1);

20.Es all new features ??
 Es feauture ? 
🔹 1. let and const
🔹 2. Arrow Functions
🔹 3. Template Literals
🔹 4. Default Parameters
🔹 5. Destructuring
🔹 6. Spread and Rest Operators (...)
🔹 7. Classes
🔹 8. Promises
🔹 9. Modules (import / export)
🔹 10. for...of Loop
🔹 11 Optional Chaining ?. (ES2020)

21.Nullish Coalescing ??
if valu has null and undefined only then we can show 
our value

let nameHas = ""  => it is stirng value  ❌ it shoub be 
undefined and null only

let myname;
let result = myname ?? 'value is not there';
console.log(result);
namehas ?? 'name is not defined '

Nullish Coalescing (??) JavaScript में default 
value देने के लिए use होता है, लेकिन सिर्फ तब जब 
value null या undefined

22. reverse the number  ??

there is three types Reverse 
rednahc navuhb ==> for 
navuhb rednahc ==> reduce
chander bhuvan

function getRevers(number) {
  let str = number.toString();
  let newStr = '';
  for (let i = str.length - 1; i >= 0; i--) {
    newStr += str[i];
  }

  newStr = Number(newStr);

  return newStr;
}

console.log(getRevers(2413));






1.find the character count ?
let str = 'assssssdfdfdfdf';
1. find count of all ??
let str = 'assssssdfdfdfdf';
function getCount(strs) {
  let obj = {};
  for (let char of strs) {
    if (obj[char]) {
      obj[char]++;
    } else {
      obj[char] = 1;
    }
  }

  return obj;
}

console.log(getCount(str));

// 2nd method 

function firstnonRepating(str) {
  let obj = {};
  for (let char of str) {
    obj[char] = (obj[char] || 0) + 1;
  }
  return obj;
}
console.log(firstnonRepating('aabbcddeeff'))

23. find d count ??
let str = 'assssssdfdfdfdf';
function getCount(strs) {
  let obj = {};
  for (let char of strs) {
    if (char === 'd') {
      if (obj[char]) {
        obj[char]++;
      } else {
        obj[char] = 1;
      }
    }
  }

  return obj;
}
console.log(getCount(str));

// best way 
let { d } = charCount('assssssdfdfdfdf');
console.log({ d });

23.1 Find frequency of elements ??

function getarr(arr) {
  let obj = {};
  for (let char of arr) {
    obj[char] = (obj[char] || 0) + 1;
  }
  return obj;
}
console.log(getarr([1, 2, 2, 3, 3, 3]));

24. do Reverse the char single and multiple character ??
if we have single charater then go with for and if we have multiple char then go with reduce 

there is three tyeps reverse 

rednahc navuhb ===> for
chander bhuvan ===> reduce
navuhb rednahc ===> map

reduce and for is best way

1. single words
let str = 'bhuvan chander';
let newStr = '';
for (let i = str.length - 1; i >= 0; i--) {
  newStr += str[i];
}

2. more then single
console.log(newStr);
let results = str.split(' ').reduce((rev, cahr) => cahr + ' ' + rev);

3.
let results = str.split(' ').reduce((rev, cahr) => cahr + ' ' + rev);
console.log(results);

25.Palindrome check करो (जैसे "madam" → palindrome).
function checkPalindrom(str) {
  let revserVal = str.trim().toLowerCase().split('').reverse().join('');
  return revserVal === str.trim().toLowerCase();
}
console.log(checkPalindrom(' Ram '));

26. 

simple clouser with counter
function getCounter() {
  let count = 0;

  return function inner() {
    count++;
    return count;
  };
}

let result = getCounter();
console.log(result());
create a clouser example with couter 
   create Functions => 
   increement, decreement, and getCount ??
   
   function getConter() {
  let count = 0;
  return {
    increement: function () {
      count++;
      return count;
    },
    decreement: function () {
      count--;
      return count;
    },
    getCount: function () {
      return count;
    },
  };
}

let counter = getConter();

console.log(counter.increement());
console.log(counter.increement());
console.log(counter.decreement());
console.log(counter.getCount());

27.Reverse an array without using the .reverse() method ??
const arr = [1, 2, 3, 4, 5, 6];
const result = [];
for (let i = arr.length - 1; i >= 0; i--) {
  result.push(arr[i]);
}
console.log(result);

28.find the max number ?
let str = [8, 9, 10, 1, 2, 4, 20, 20, 30, 10, 15, 50, 60, 90, 4];

let result = str.sort((a, b) => b - a);
console.log(result[0]);

29.get the averae from array ? 

let arr = [10, 20, 30, 40];
function getave(num) {
  let sum = num.reduce((ac, curr) => acc + +curr, 0) / num.length;
  return sum;
}
console.log(getave(arr));

30.find two array are equal or not ?

let arr1 = [1, 2, 3, 4, 5, 6, 7, 8];
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8];

let arr1 = [1, 2, 3, 4, 5, 6, 7, 8];
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8];
let result =
  arr1.length === arr2.length &&
  arr1.every((num, index) => num === arr2[index]);

console.log(result);

31.get some of this number value 123456123456 
let num = 123456123456;
let str = num.toString().split('');
let sum = str.map(Number).reduce((acc, curr) => acc + curr, 0);
console.log(sum);

32.find vovles form string ?

let str = 'bhuvan chander joshi';

function getvoWels(str) {
  let reuslt = str
    .split('')
    .filter((char) => 'aioue'.includes(char.toLowerCase()));

  return reuslt;
}

console.log(getvoWels('react router dom'));

33. check first string starts with second strings ?
function matchStr(str1, str2) {
  let result = str1.trim().toLowerCase().startsWith(str2.trim().toLowerCase());
  return result;
}

console.log(matchStr('reactRouter', 'ReactRouter'));


34. indexing => get last index of array ? 
const arr = [10, 20, 50, 30, 40, 50, 50];
1.find first 50 index in aray 
let firstIndex = arr.indexOf(20);
console.log(firstIndex);

2. find second 50 in the array 
let firstIndex = arr.indexOf(50);
let secondIndex = arr.indexOf(50, firstIndex + 1);
console.log(secondIndex);
3.lastIndex
const arr = [10, 20, 50, 30, 40, 50, 50];
let lastIndex = arr[arr.length - 1];

35.exchange the value by using third var a = 20, b =30 ?
var a = 20;
var b = 'bhhvakdfk';
sol:
[a, b] = [b, a];
console.log(a);

36.How can we sort alphabetically ??
const fruits = ['Banana', 'apple', 'Mango', 'cherry'];	

let result = fruits.sort((a, b) => a.localeCompare(b));
console.log(result);

36. give output ?? 
for (let i = 0; i < 10; i++) {
  setTimeout(() => {
    console.log(i);
  },1000);
}

and 
for (var i = 0; i < 10; i++) {
  setTimeout(() => {
    console.log(i);
  },1000);
}

36.
const students = [
  {
    name: 'Rahul',
    rollNum: 101,
    marks: 49,
    result: 'failed',
  },
  {
    name: 'Amit',
    rollNum: 102,
    marks: 72,
    result: 'passed',
  },
  {
    name: 'Neha',
    rollNum: 103,
    marks: 45,
    result: 'failed',
  },
  {
    name: 'Priya',
    rollNum: 104,
    marks: 65,
    result: 'passed',
  },
  {
    name: 'Ankit',
    rollNum: 99,
    marks: 100,
    result: 'passed',
  },
  {
    name: 'Soniya',
    rollNum: 79,
    marks: 196,
    result: 'passed',
  },
];

1.get marks of all students ??

let totalmarks = students.reduce((sum, stuMarks) => sum + stuMarks.marks, 0);
console.log('total marks is ', totalmarks);
// it's good way to use reduce
// other questions
Find students who have passed the exam
Find students who have marks above 100
Get the total marks of all students
Find the names of students who scored 80+ marks
Find the names of students who failed
Give 20 grace marks to students who scored less than 50, then get the updated total marks of all students

37. what is protype and protype inhertence ??

👉 JavaScript mein har object ke paas ek 
hidden object hota hai jisse wo properties 
aur methods le sakta hai.

Prototype Inheritance:
👉 Jab ek object dusre object se properties/methods
 use karta hai through prototype, 
 use prototype inheritance kehte hain.
 
 let obj = {
  name: 'bhuvan',
  age: 32,
  hobby: 'playing cirkate',
};

// taking hobby value by using __proto__
let obj1 = {
  name: 'Rahul',
  age: 33,
  __proto__: obj,
};

console.log(obj1.hobby);

// geing method one obj to another obj

let parent = {
  sayHi() {
    console.log("Hi");
  }
};
let child = {};

child.__proto__ = parent;
child.sayHi(); // Hi

38. what is call(), apply(), bind()?
👉 Ye teeno methods use hote hain function ka
 this control karne ke liye
 
मान लो हमारे पास एक object है जिसमें method है,
और हम उसी method को किसी दूसरे object में use करना चाहते हैं।
यानी हम function/method borrow कर रहे हैं।
इसके लिए JavaScript में call, apply, और bind methods 
का use किया जाता है।

// jab oject ka method use kar rahe ho 

// call ==> Arguments comma separated pass hote hain
   obj.info.call(obj1, 'Delhi', 'India')
// apply ==> Bas difference: arguments array 
     mein pass hote hain
    obj.info.apply(obj1, ['HYD', 'India'])

// bind => Function ko immediately call nahi karta
          // Ek new function return karta hai with fixed this
	let result = obj.info.bind(obj1, 'Uttrakhand', 'India');
	console.log(result());
let obj = {
  name: 'Bhuvan',
  age: 32,
  info: function (city, country) {
    return `${this.name} and ${this.age} ${city} and country is ${country}`;
  },
};
let obj1 = {
  name: 'rahul',
  age: 33,
};
console.log(obj.info.call(obj1, 'Delhi', 'India'));
console.log(obj.info.apply(obj1, ['HYD', 'India']));
let result = obj.info.bind(obj1, 'Uttrakhand', 'India');
console.log(result());


38.💡 this क्या है?
 
this JavaScript में एक special object reference है, 
जो उस context को point करता है जहां function 
call हुआ है।
मतलब — this हमेशा उसी चीज़ को refer करता है 
जो function के current execution context में है।
💡 Arrow Function में this की खास बात
Arrow function का this lexical scope follow करता है।
यानि arrow function खुद का this नहीं बनाता, 
वो outer scope का this लेता है।
Arrow function apna खुद का this नहीं बनाता।
यह अपने parent (lexical) scope का this लेता है।
मतलब function के बाहर जो this है, 
वही arrow function में भी रहेगा।
Arrow function में this dynamic नहीं, 
हमेशा lexical (defined by surrounding scope) होता है।

39.Event Delegation का मतलब है:
Event Delegation का मतलब है:
Child elements पर click होने वाले events को parent element पर handle करना।
यानि हर button पर अलग-अलग event लगाने की बजाय, एक ही parent पर event लगाते हैं और ये पहचानते हैं कि किस child पर click हुआ।
Products API से आते हैं
हर product में Add to Cart और Wishlist button है
Products dynamic हैं (filter, pagination)
 
<div className="product-list" onClick={handleAction}>
  {products.map((p) => (
    <div key={p.id} className="card">
      <h3>{p.name}</h3>
      <p>₹{p.price}</p>
 
      <button data-action="cart" data-id={p.id}>Add</button>
      <button data-action="wishlist" data-id={p.id}>❤️</button>
    </div>
  ))}
</div>
 
how to access data like ==> e.target.dataset.id, e.target.e.target.dataset.actiont


40. find event and odd numbers ?

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 21, 12, 23, 4, 488];
let even = num.filter((numValue) => numValue % 2 === 0);
console.log(result);
 
let odd = num.filter((numValue) => numValue % 2 !== 0);
console.log(odd);

41. grouping ??  Group full objects instead of names

const fruits = [
  { name: 'Apple', type: 'Pome' },
  { name: 'Pear', type: 'Pome' },
  { name: 'Banana', type: 'Berry' },
  { name: 'Mango', type: 'Drupe' },
  { name: 'Peach', type: 'Drupe' },
  { name: 'Strawberry', type: 'Berry' },
];

// output should be 
{
  Pome: ["Apple", "Pear"],
  Berry: ["Banana", "Strawberry"],
  Drupe: ["Mango", "Peach"]
}

let result = fruits.reduce((acc, fruit) => {
  if (!acc[fruit.type]) {
    acc[fruit.type] = [];
  }
  acc[fruit.type].push(fruit.name);

  return acc;
}, {});

console.log(result);

42.How to find Object is emty or not ?
//
const user = { name: 'Bhuvan', age: 25 };
if (Object.keys(user).length === 0) {
  console.log('user lenght is 0');
} else {
  console.log(Object.keys(user).length);
}

42.1 find obj keys and value ??


const user = { name: 'Bhuvan', age: 25 };
//keys lenght
let result = Object.keys(user).length;
console.log(result);
//values 
let objValues = Object.values(user);
let objValuesLength = Object.values(user).length;
console.log(objValuesLength);

43.what is friz and seal in js ?

Object.seal और Object.freeze दोनों में केवल top-level 
properties ही lock होती हैं।
👉 ये दोनों shallow होते हैं, इसलिए nested object lock
 नहीं होता।
 
Object.seal ==> object.seal mein top-levelki properties ko 
edit kiya ja sakta hai.

🔒 Object.seal
Top-level:
❌ नई property add नहीं कर सकते
❌ property delete नहीं कर सकते
✅ existing property की value edit कर सकते हैं

❄️ Object.freeze
Top-level:
❌ नई property add नहीं कर सकते
❌ property delete नहीं कर सकते
❌ existing property की value edit नहीं कर सकते

45.slice and splice  ?
 
slice() only work on  ===>
Works on:
Arrays ✅
Strings ✅
 
splice() only work on ===>
Can add/remove/replace elements.
Modifies the original array. ✅
Only works on arrays
❌ strings are immutable, 
so splice won’t work on strings.

splice() array को modify करने वाला method है।
यह elements को add, remove या replace करने के लिए use होता है।

==> array.splice(start, deleteCount, item1, item2, ...)
अगर आप splice() में deleteCount नहीं देते (या 0 देते) और कोई नया item भी insert नहीं करते, तो:
Original array unchanged रहेगी
Return value (new array) हमेशा empty array [] होगी
ye original ko change karta hai 

45.1 make a copy from index 20  to 30 ??
const arr = [10, 20, 30, 40, 50, 10, 20, 30, 40, 50];
const arrCopy = arr.slice(1, 5);
console.log(arrCopy);

45.2 remoe 20 and 30 and add 60,70 ?
so it work like arr.splice(fromStart, delteCount, newItems)

const arr = [10, 20, 30, 40, 50, 10, 20, 30, 40, 50];
arr.splice(1, 2, 60, 70);
console.log(arr);

45.3 split only first 5 letter form the string ?
let str = 'rsspaulreactRouterDom';

let str = 'rsspaulreactRouterDom';
let result = str.slice(0, 5); // i Started form 0
console.log(result.length);

45.4 Table में केवल top 10 records दिखाने के लिए slice()
const technologies = [
  { id: 1, tech: 'React', vulnerability: false },
  { id: 2, tech: 'Angular', vulnerability: true },
  { id: 3, tech: 'Vue', vulnerability: false },
  { id: 4, tech: 'Node', vulnerability: true },
  { id: 5, tech: 'JavaScript', vulnerability: false },
  { id: 6, tech: 'TypeScript', vulnerability: true },
  { id: 7, tech: 'HTML', vulnerability: false },
  { id: 8, tech: 'CSS', vulnerability: true },
  { id: 9, tech: 'Redux', vulnerability: false },
  { id: 10, tech: 'Next.js', vulnerability: true },
  { id: 11, tech: 'MongoDB', vulnerability: false },
  { id: 12, tech: 'Express', vulnerability: true },
];
45.5
let first10 = technologies.slice(0, 10);
console.log(first10); कैसे use करेंगे?

const original = ['Apple', 'Banana', 'Mango', 'Orange', 'Pineapple'];
// Step 1: 'Mango' के बाद 2 items add करना
// Mango index = 2
original.splice(3, 0, 'Kiwi', 'Grapes');

46.localeCompare() क्या है? (Hindi में)
localeCompare() JavaScript का एक string method है,
 जिसका उपयोग दो strings को compare करने के लिए 
 किया जाता है।
यह alphabetical order (A–Z / Z–A) में sorting 
करने में बहुत उपयोगी है और language (locale) rules को follow करता है।

arrange alphabatically from the array ? 
if you are using sort so sort always change 
the orignal array as well !
const fruits = ['apple', 'banana', 'mango', 'orange', 'grapes'];
let result = fruits.sort((a, b) => a.localeCompare(b));
console.log(result);

46.1 create a array object and display the data and add the sort alphabatically button after click on button data should be display alphabatically ?
 solution === if you are sorting the array make a copy of original state object array then sort it 
 
 
 import { useState, useEffect } from 'react';
import usersData from '../jason/data';
 
const User = () => {
  const [userData, setUserData] = useState(usersData);
 
  const handleSort = () => {
    let newarr = [...userData];
    let sortarray = newarr.sort((a, b) => a.name.localeCompare(b.name));
    console.log(sortarray);
    setUserData(sortarray);
  };
 
  return (
    <>
      <div>
        <button onClick={handleSort}> sort the aray </button>{' '}
      </div>
      <ul>
        {userData.map((data) => {
          return <li key={data.id}> {data.name} </li>;
        })}
      </ul>
    </>
  );
};
 
export default User;

47.   

{students.length && 'Students not found !'}
// solution ==> { students.length ===0 && 'No students found !' }, 
{! students.length  && 'No students found !' }

48. what is curying and why it is import ?
🔥 What is Currying?
👉 Currying ka matlab:
Ek function ko multiple functions me
 tod dena (one argument at a time)
 
 🚀 Use of Currying (Important 🔥)
 🟢 1. Reusability
 👉 Ek value fix karke baar baar use kar sakte ho
 👉 Kuch arguments pehle pass kar sakte ho, baaki baad me
 👉 Complex logic ko chhote reusable parts me tod deta hai

🟣 4. React me use (Real Case 🔥)
👉 Event handlers me
const handleClick = (id) => () => {
  console.log("Clicked:", id);
};

👉 “Currying is a technique where a function takes
one argument at a time and 
returns a new function, enabling reusability
and partial application.”

🔥 Concept: Value Fix kaise hoti hai?

👉 Jab tum currying use karte ho,
to outer function ka variable memory me 
store (closure) ho jata hai.

🧠 Important Concept: Closure
👉 Ye sab possible hai because of closure
👉 Inner function:

outer function ka variable yaad rakhta hai

function add(a) {
  return function (b) {
    return a + b;
  };
}

===> add(2)(5) // if had c then ==> a(2)(5)(7)

48. what is event loop in js ??
👉 The Event Loop is a mechanism in JavaScript that handles asynchronous operations and ensures non-blocking execution.
“The Event Loop continuously checks whether the call stack is empty. If it is, it takes tasks from the queues and pushes them to the stack for execution.”

👉 “Both setTimeout and Promises go to Web APIs, but after execution stack is empty, the event loop first executes microtasks (Promises) and then macrotasks (setTimeout).”

⚙️ How it Works (Step by Step)
	Call Stack
	Executes synchronous code
	Web APIs
	Handles async tasks like:
	setTimeout
	API calls
	Promises
	Queues
Microtask Queue → Promises (.then, .catch)
Callback Queue (Macrotask) → setTimeout, setInterval
Event Loop
Waits until the call stack is empty
Executes:
All microtasks first
Then callback (macrotask) queue

console.log("A");
setTimeout(() => {
  console.log("B");
}, 0);
Promise.resolve().then(() => {
  console.log("C");
});
console.log("D");
// output 

A
D
C
B
The Event Loop is responsible for 
executing asynchronous code by moving 
tasks from the queue to the call stack once 
it becomes empty, prioritizing microtasks 
over macrotasks.”

49.Find second largest number ??
const arr = [10, 10, 20, 20, 15];

// chck is there anu duplicate
let uniq = arr
  .filter((num, index) => arr.indexOf(num) === index)
  .sort((a, b) => b - a);

let secondlarget = uniq[1];

console.log(secondlarget);

50. Move all zeros to end ??
const arr = [0, 1, 0, 3, 12];
let numbers = arr.filter((num) => num !== 0);
let zerovalue = arr.filter((num) => num === 0);
let finalResult = [...numbers, ...zerovalue];
console.log(finalResult); // [1, 3, 12, 0, 0]




















extra time pratice ===>
1.add hass tag and remove white spece output should be  > #MyNmeIsBhuvanChanderJsohi ? 
2 .Print only the prime numbers from the array [1,2,3,4,5,6].
एक prime number वो number होता है जो 1 और खुद number के अलावा किसी और number से divisible न हो।
Example: 2, 3, 5, 7, 11 आदि।


function isPrime(num) {
  if (num <= 1) return false; // 0 और 1 prime नहीं → यहीं function खत्म हो जाएगा

  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false; // divisible → prime नहीं → function यहाँ खत्म
  }

  return true; // अगर loop पूरी तरह चला और divisible नहीं मिला → prime → return true
}

हम तो function में सिर्फ़ एक ही return कर सकते हैं, फिर ऊपर वाले function में multiple return कैसे हैं?
🔹 जवाब:
एक function में कई return statements हो सकते हैं, लेकिन एक ही समय में सिर्फ़ एक return execute होता है।
जब function return statement तक पहुँचता है, function वहीं turant खत्म हो जाता है और value return कर देता है।
🔹 आपके function को step by step समझें:

Flow Example:
अगर num = 1 → पहली line return false execute होगी → function खत्म
अगर num = 4 → loop में i = 2 → 4 % 2 === 0 → return false → function खत्म
अगर num = 5 → loop में कोई divisible नहीं मिला → last line return true execute


9. give the factorial ?
फैक्टोरियल (Factorial) का मतलब होता है —
किसी भी संख्या को उससे छोटी सभी प्राकृतिक संख्याओं से गुणा करना।
🔹 उदाहरण:
अगर संख्या 5 है,
तो उसका फैक्टोरियल (5!) इस तरह निकाला जाता है 👇
5! = 5 × 4 × 3 × 2 × 1 = 120

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    // console.log(i);
    result *= i;
  }
  return result;
}

console.log(factorial(2));
console.log(factorial(3));
console.log(factorial(5));

 how to find prime number ?
function getNum(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
    return ' Yes number is prime ';
  }
}

console.log(getNum(7));
console.log(getNum(13));
console.log(getNum(9));
console.log(getNum(10));

20. factorial of num ?

function fac(num) {
  let result = 1; // factorial हमेशा 1 से शुरू होता है

  for (let i = 1; i <= num; i++) {
    result *= i; // हर बार multiply करना होता है
  }

  console.log(result);
}

fac(5); // Output: 120
