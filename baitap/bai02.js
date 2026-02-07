let numberList = [];

for (let i = 0; i < 10; i++) {
    let inputNumber = prompt("Nhập số nguyên thứ " + (i + 1) + ":");
    if (inputNumber === null || inputNumber === "") {
        break;
    }
    numberList.push(Number(inputNumber));
}

if (numberList.length === 0) {
    console.log("Không có số lớn nhất");
} else {
    let maxValue = numberList[0];
    let maxIndex = 0;

    for (let i = 1; i < numberList.length; i++) {
        if (numberList[i] > maxValue) {
            maxValue = numberList[i];
            maxIndex = i;
        }
    }

    console.log("Số lớn nhất: " + maxValue);
    console.log("Vị trí: " + maxIndex);
}