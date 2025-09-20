// let arr=[4,6,8,7,9,12,13];
// let num = 5;
// function getElement(arr,num){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>num){
//            console.log(arr[i]); 
//         }
//     }
    
//   } getElement(arr,num);
// question 2
// let str="parimaurya";
// function countVowels(str){
//     let count=0;
//     for(let i=0;i<str.length;i++){
//         if(str[i]=='a'||str[i]=='e'||str[i]=='i'||str[i]=='o'||str[i]=='u'){
//             count++;
//         }
//     }
//     console.log(count);
// }countVowels(str);
// question 3
// let start=100;
// let end=200;
// function generate(start,end){
//   return Math.floor(Math.random()*(end-start+1))+start;
// }
// question 4
// function findLargestCountry(countries) {
//   if (!Array.isArray(countries) || countries.length === 0) {
//     return null; // Handle invalid input
//   }
//   let largest = countries[0];
//   for (let i = 1; i < countries.length; i++) {
//     if (countries[i].length > largest.length) {
//       largest = countries[i];
//     }
//   }
//   return largest;
// }

// // Example usage:
// const countryArray = ["India", "United States of America", "China", "Brazil"];
// console.log(findLargestCountry(countryArray)); // Output: United States of America

// question 5
// let str = "abcdabcdefgggh";

// // Function to get string with all unique elements
// function getUnique(str) {
//   let ans = "";
//   for (let i = 0; i < str.length; i++) {
//     let currChar = str[i];
//     // If current character is not already in ans, add it
//     if (ans.indexOf(currChar) == -1) {
//       ans += currChar;
//     }
//     // Otherwise, it is a duplicate and is skipped
//   }
//   return ans;
// }

// console.log(getUnique(str)); // Output: "abcdefg"

const object ={
  message : "Hello, World!",
  logMessage: function() {
    console.log(this.message);
  } 
};
setTimeout(object.logMessage, 1000); // After 1 second, what will be logged to the console?
// After 1 second, "undefined" will be logged to the console. This is because when the logMessage function is passed to setTimeout, it loses its context (the 'this' reference), and 'this.message' becomes undefined.  
let length = 4;
function callback() {
  console.log(this.length);
}
const object1={
  length: 5,
  method: function(callback) {
    callback();
  },
};
object1.method(callback, 1, 2);
// What will be logged to the console when object1.method is called?
// The output will be 4. In this case, the callback function is called without any specific context, so 'this' refers to the global object (or undefined in strict mode). Since there is a global variable 'length' with a value of 4, that value is logged to the console.