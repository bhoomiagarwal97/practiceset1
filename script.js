//write a for pallindrome string
//declare a string
//check in the loop, if the reverse string is same
//if same, print output as "yes it is a pallindrome"

//not same, print output as "no it is not a pallindrome"
//to print in javascript you need console.log()
const str = "madam";
let isPalindrome = true;

for (let i = 0; i < str.length / 2; i++) {
  if (str[i] !== str[str.length - 1 - i]) {
    isPalindrome = false;
    break;
  }
}

if (isPalindrome) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}