//Question 1
let num = [1, 2, 3, 4, 5];
let sum = num.reduce((total, num) => total + num)
console.log("Sum of the numbers is: ", sum);

//Question 2
num.push(6);
console.log("Array after adding new number: ", num);

//Question 3
num.shift();
console.log("Array after removing first number: ", num);

//Question 4
num.reverse();
console.log("Reverse array: ", num);

//Question 5
let exist = num.includes(5);
if (exist) {
    console.log("True");

}
else {
    console.log("False");
}

//Question 6
let num2 = [6, 5, 4, 3, 2];
let mul = num2.map((num) => num * 2);
console.log("Multiplied array with 2: ", mul);

//Question 7
let greaterNumber = num.filter((num) => num > 3);
console.log("Numbers greater than 3: ", greaterNumber); 
//Question 8
let firstEven = num.find(num => num % 2 === 0);
console.log("First number divisible by 2:", firstEven);