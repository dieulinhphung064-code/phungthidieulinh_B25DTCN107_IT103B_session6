let totalElements = Number(prompt("Nhập n:"));

if (totalElements < 0) {
    console.log("Số lượng phần tử không hợp lệ");
} 
else if (totalElements === 0) {
    console.log("Mảng không có phần tử");
} 
else {
    let numberArray = [];
    for (let i = 0; i < totalElements; i++) {
        let inputValue = Number(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
        numberArray.push(inputValue);
    }

    let negativeCount = 0;

    for (let i = 0; i < numberArray.length; i++) {
        if (Number.isInteger(numberArray[i]) && numberArray[i] < 0) {
            negativeCount++;
        }
    }

    console.log(negativeCount);
}