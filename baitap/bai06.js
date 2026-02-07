let originalArray = ["JavaScript", 0, null, true, 7, " "];
let filteredArray = [];

for (let i = 0; i < originalArray.length; i++) {
    if (originalArray[i]) {
        filteredArray.push(originalArray[i]);
    }
}

console.log(filteredArray);