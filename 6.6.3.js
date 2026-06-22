const userInput = +prompt("Введите любое число:");
const resultArr = [];

if (!isNaN(userInput) && userInput >= 0) {
    for (let i = 0; i <= userInput; i++) {
        resultArr.push(i);
    }
    console.log(resultArr);
} else {
    console.log("Пожалуйста, введите корректное положительное число.");
}