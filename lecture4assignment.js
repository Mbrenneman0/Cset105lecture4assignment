// Lecture 4 Assignment
//Mike Brenneman and John Costigan

const prompt = require("prompt-sync")();

// Exercise 1 - max function

    function max(...numbers){
        let result = -Infinity;
        for (let number of numbers) {
            if (number > result){
                result = number;
            }
        }
        return result;
    }
    console.log(max(5,6,2,-3))



// Exercie 2 - reverse

function reverseOrder(number){
    tempNumber = String(number);
    let newNumber = "";
    if(tempNumber[0] === "-"){
        newNumber += tempNumber[0]
        tempNumber = tempNumber.slice(1)
    }

    let totalIterations = tempNumber.length;
    for(let i = totalIterations -1; i >= 0; i--)
    {
        newNumber += tempNumber[i];
        tempNumber = tempNumber.slice(0, i);
    }

    return newNumber;

}

console.log("input a number to reverse: ");
console.log(reverseOrder(prompt("-> ")));


// Exercise 3 - uppercase function

function upperFunc(input){
    for(let i = 0; i < input.length; i++){
        if(input.charCodeAt(i) >= 97 && input.charCodeAt(i) <= 122){
            input = input.slice(0,i) + String.fromCharCode(input.charCodeAt(i) -32) + input.slice(i+1);
        }
    }

    return input;
}

console.log("input a string: ")
console.log(upperFunc(prompt("-> ")))

// Exerise 4 - inverted case

function invertFunc(input){
for(let i = 0; i < input.length; i++){
    if(input.charCodeAt(i) >= 97 && input.charCodeAt(i) <= 122){
        input = input.slice(0,i) + String.fromCharCode(input.charCodeAt(i) -32) + input.slice(i+1);
    }
    else if(input.charCodeAt(i) >= 65 && input.charCodeAt(i) <= 90){
        input = input.slice(0,i) + String.fromCharCode(input.charCodeAt(i) + 32) + input.slice(i+1);
    }
}
return input;
}

console.log("input a string: ")
console.log(invertFunc(prompt("-> ")))