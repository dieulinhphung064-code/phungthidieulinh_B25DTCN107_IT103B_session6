let numberList = [];
let validNumbers = [];

for (let index = 0; index < 10; index++) {
    let inputValue = prompt("Nhập số nguyên thứ " + (index + 1) + ":");
    if (inputValue === null || inputValue === "") {
        break;
    }
    numberList.push(inputValue);
}

for (let i = 0; i < numberList.length; i++) {
    let currentValue = Number(numberList[i]);
    if (Number.isInteger(currentValue) && currentValue >= 10) {
        validNumbers.push(currentValue);
    }
}

if (validNumbers.length > 0) {
    console.log(validNumbers.join(" "));
} else {
    console.log("Không có số nào lớn hơn 10");
}