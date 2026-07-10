// question 1
// function greeting() {
//     let greet = "Hello Priyanshu";
//     return greet + " welcome";
// }
// let result = greeting();
// console.log(greeting());

// question 2
// function addTwoNumbers(num1, num2) {
//     return num1 + num2;
// }
// let result = addTwoNumbers();
// console.log(addTwoNumbers(5, 5));

// question 3
// function isEven(num) {
//     if (num % 2 === 0) {
//         return (`${num} is even`);
//     } else {
//         return (`${num} is odd`);
//     }
// }
// console.log(isEven(4));

// question 4
function bigOfThree(num, num1, num2) {
    if (num > num1) {
        if (num > num2) {
            return (`${num} is  greater than ${num1} and ${num2}`);
        } else {
            return (`${num2} is greater means num2 is greater`);
        }
    } else {
        if (num1 > num2) {
            return (`${num1} is greater means num1 is greater`);
        } else {
            return (`${num2} is greater means num2 is greater`);
        }

    }

}
console.log(bigOfThree(5, 5, 11));

// question 5
// function celsiusToFahrenheit(celsius) {
//     return (celsius * 9 / 5) + 32;
// }
// let result = celsiusToFahrenheit();
// console.log(celsiusToFahrenheit(40));

// question 6
// function arrSum() {
//     let arr = [10, 20, 30, 40];
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     return sum;
// }
// console.log(arrSum());

// question 7
// function getFullName(person) {
//     return person.firstname + " " + person.lastname;
// }

// let obj1 = {
//     firstname: "priyanshu",
//     lastname: "vashist"
// };
// console.log(getFullName(obj1));

// question 9
// fun

// question 10
// function calculator(num1, num2, operation) {
//     if (operation === '+') {
//         return num1 + num2;
//     } else if (operation === '-') {
//         return num1 - num2;
//     } else if (operation === '*') {
//         return num1 * num2;
//     } else {
//         return num1 / num2;
//     }
// }
// console.log(calculator(5, 4, '*'));

// question 8
// function filterAdults(people) {
//     let result = [];

//     for (let i = 0; i < people.length; i++) {
//         if (people[i].age >= 18) {
//             result.push(people[i]);
//         }
//     }

//     return result;
// }
// console.log(filterAdults([{ name: "priyanshu", age: 18 }, { name: "priyanshi", age: 18 }, { name: "anachal", age: 21 }, { name: "Rohan", age: 17 }]));