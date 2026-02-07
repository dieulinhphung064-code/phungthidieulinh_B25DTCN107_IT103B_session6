let totalElements = Number(prompt("Nhập số phần tử n:"));

if (totalElements < 0) {
    console.log("Số lượng phần tử không được âm");
} else if (totalElements === 0) {
    console.log("Mảng không có phần tử");
} else {
    let inputArray = [];
    for (let i = 0; i < totalElements; i++) {
        let value = prompt("Nhập ký tự thứ " + (i + 1) + ":");
        inputArray.push(value);
    }

    let totalSum = 0;
    let hasNumber = false;
    for (let i = 0; i < inputArray.length; i++) {
        if (!isNaN(inputArray[i]) && inputArray[i].trim() !== "") {
            totalSum += Number(inputArray[i]);
            hasNumber = true;
        }
    }

    if (hasNumber) {
        console.log(totalSum);
    } else {
        console.log("Không có phần tử nào là số");
    }
}