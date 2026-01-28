
// Task 1: Add Two Numbers

function addTwoNumbers(a, b) {
  return a + b;
}
console.log(addTwoNumbers(3, 5)); // 8


// Task 2: Check Even or Odd

function evenOrOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(evenOrOdd(7)); // Odd



// Task 3: Celsius to Fahrenheit

function celsiusToFahrenheit(c) {
  return c * 1.8 + 32;
}
console.log(celsiusToFahrenheit(0)); // 32



// Task 4: Return Full Name

function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(fullName("Ali", "Khan")); // Ali Khan



// Task 5: Square a Number

function squareNumber(num) {
  return num **2;
}
console.log(squareNumber(4)); // 16



// Task 6: Count Vowels

function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";

  str = str.toLowerCase();

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("Hello")); // 2



// Task 7: Find Maximum of Three Numbers

function maxOfThree(a, b, c) {
  let max = a;

  if (b > max) max = b;
  if (c > max) max = c;

  return max;
}
console.log(maxOfThree(3, 9, 5)); // 9



// Task 8: Reverse a String

function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log(reverseString("abc")); // cba



// Task 9: Palindrome Check

function isPalindrome(word) {
  word = word.toLowerCase();
  let reversed = reverseString(word);
  return word === reversed;
}
console.log(isPalindrome("Madam")); // true



// Task 10: Factorial

function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5)); // 120



// Task 11: Largest Number in Array

function largestInArray(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(largestInArray([2, 5, 9, 1])); // 9



// Task 12: Return Even Numbers Only

function evenNumbers(arr) {
  let evens = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}
console.log(evenNumbers([1, 2, 3, 4])); // [2, 4]



// Task 13: Sum of Array Numbers

function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(sumArray([1, 2, 3])); // 6



// Task 13 (Repeat): Calculate Discount Price

function calculateDiscount(price, discountPercent) {
  let discountAmount = (price * discountPercent) / 100;
  let finalPrice = price - discountAmount;
  return finalPrice;
}
console.log(calculateDiscount(100, 20)); // 80



// Task 14: Generate 4-Digit OTP

function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}
console.log(generateOTP()); // Random 4-digit OTP


// Task 15: Count Words in a Sentence

function countWords(sentence) {
  sentence = sentence.trim();
  let words = sentence.split(" ");
  return words.length;
}
console.log(countWords(" Hello world ")); // 2



// Task 16: Student Grade Calculator

function calculateGrade(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Fail";
  }
}
console.log(calculateGrade(82)); // B



// Task 17: Voting Eligibility

function votingEligibility(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}
console.log(votingEligibility(17)); // Not Eligible
