
1.crate a Function and give two parameter and find 
  word count ?
  ex : getCharCount("bhuvan Chadner joshi", "i")
  function getCharCount(word, letter) {
  let j = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i] === letter) {
      j++;
    }
  }
  return `${letter} count is ${j} times`;
}
console.log(getCharCount('bhuvan Chadnera joshi', 'a'));
function getCharCount(word, letter) {
  let result = word.split(' ').filter((char) => char === letter);
  return result.length;
}

console.log(getCharCount('bhuvan Chadnera joshi rss joshi', 'joshi'));

2. is palidrome or not ??
function isPalidrome(str) {
  let userName = str.trim().split('').reverse().join('');
  return userName === str.trim();
}

console.log(isPalidrome('ram'));
console.log(isPalidrome('madam'));

3. find maximu number from array ??
let arr = [5, 99, 15, 42, 78, 100, 3];
let result = arr.sort((a, b) => b - a);
console.log(result[0]);

let arrnew = [-250, 120, -450, 90, 330, -600, 75];
let newResult = arrnew.sort((a, b) => b - a);
console.log(newResult[0]);

4. find average  ??
let arr = [5, 99, 15, 42, 78, 100, 3];
let ave = arr.reduce((acc, curr) => acc + curr, 0) / arr.length;
console.log(ave);

5. array are equal or not ?

let arr1 = [1, 2, 3, 4];
let arr2 = [1, 2, 3, 4];

let equal =
  arr1.length === arr2.length &&
  arr1.every((num, index) => num === arr2[index]);

console.log(equal);

6.Write a function that accepts a number as input and returns the sum of all digits of that number.??

function getSum(num) {
  let str = num.toString();

  let total = 0;
  for (let i = 0; i < str.length; i++) {
    total += Number(str[i]);
  }

  return total;
}

console.log(getSum(12345));

7.Remove Duplicate Elements from an Array ??
let arr = [10, 20, 10, 30, 40, 20];
let uniqueArr = [...new Set(arr)];
console.log(uniqueArr);

let arr = [10, 20, 10, 30, 40, 20];
let uniqueNum = arr.filter((num, index) => arr.indexOf(num) === index);
console.log(uniqueNum);

8 find Vowel Count in a String ??
	function getContVowels(str) {
	  let result = str.split('').filter((char) => 'aeiou'.includes(char));
	  return `vowels are ${result} and total cout is ${result.length} `;
	}
console.log(getContVowels('bhuvan chander'));

9. Calculate the Sum of Squares of an Array ??

input => [1, 2, 3]
output => 14

function getSaureCount(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i] * arr[i];
  }

  return sum;
}
console.log(getSaureCount([1, 2, 3]));


function getSaureCount(arr) {
  let reduce = arr.reduce((acc, curr) => acc + curr * curr);

  return reduce;
}	
console.log(getSaureCount([1, 2, 3]));

10. write a Function to check if a given String startsWith
    a specific substring ??
	
function startsWith(str, str1) {
  let result = str.trim().toLowerCase().startsWith(str1.trim().toLowerCase());

  return result;
}

console.log(startsWith('bhuvan', 'BHUVAN'));




	



