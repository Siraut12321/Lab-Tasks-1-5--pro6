//Question 1
function getDayOfWeek(day) {
    switch (day) {
        case 0:
            return "Monday";
        case 1:
            return "Tuesday";
        case 2:
            return "Wednesday";
        case 3:
            return "Thursday";
        case 4:
            return "Friday";
        case 5:
            return "Saturday";
        case 6:
            return "Sunday";
        default:
            return "Invalid day number";
    }
}
let userInput = Number(prompt("Enter a number between 0 and 6:"));
console.log(getDayOfWeek(userInput));


//question 2
function printNum() {
    let i = 1;
    while (i <= 10) {
        console.log(i);
        i++;
    }
}
printNum();

//Question 3

function reversNUm() {
    let i = 10;
    do {
        console.log(i);
        i--;
    }
    while (i >= 1);

}
console.log(reversNUm());
