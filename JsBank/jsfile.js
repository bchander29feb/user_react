JS 
///

Check if a string is a palindrome (ignore spaces, punctuation, and case).
function palindrome(str) {
  let strReverse = str.trim().toLowerCase().split('').reverse().join('');
  console.log(strReverse);
  console.log(str);

  if (str.trim().toLowerCase() === strReverse) {
    return ` It is palindrome`;
  } else {
    return ` No it's not palindrome `;
  }
}
console.log(palindrome(' MaDAM '));

