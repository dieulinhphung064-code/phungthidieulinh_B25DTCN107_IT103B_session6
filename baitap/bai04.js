let totalChars = Number(prompt("Nhập n:"));

if (totalChars === 0) {
    console.log("Không có ký tự số");
} else {
    let charArray = [];
    for (let i = 0; i < totalChars; i++) {
        let inputChar = prompt("Nhập ký tự thứ " + (i + 1) + ":");
        charArray.push(inputChar);
    }

    let digitArray = [];
    for (let i = 0; i < charArray.length; i++) {
        if (!isNaN(charArray[i]) && charArray[i].trim() !== "") {
            digitArray.push(charArray[i]);
        }
    }

    if (digitArray.length > 0) {
        console.log(digitArray.join(" "));
    } else {
        console.log("Không có ký tự số");
    }
}