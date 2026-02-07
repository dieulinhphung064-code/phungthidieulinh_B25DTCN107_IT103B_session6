let loginName;
let loginPassword;
let failCount = 0;

let bookList = ["Toán", "Văn", "Anh"];
let externalBooks = ["Sách Kỹ Năng", "Truyện Tranh"];

while (failCount < 3) {
    loginName = prompt("Tên đăng nhập:");
    loginPassword = prompt("Mật khẩu:");

    if (loginName === "admin" && loginPassword === "12345") {
        alert("Đăng nhập thành công!");
        break;
    }

    failCount++;

    if (loginName !== "admin" && loginPassword !== "12345") {
        alert(`Sai tài khoản và mật khẩu! Còn ${3 - failCount} lần thử.`);
    } else if (loginPassword !== "12345") {
        alert(`Sai mật khẩu! Còn ${3 - failCount} lần thử.`);
    } else {
        alert(`Sai tài khoản! Còn ${3 - failCount} lần thử.`);
    }

    if (failCount === 3) {
        alert("Tài khoản đã bị khóa!");
    }
}

if (failCount < 3) {
    let menuChoice;

    do {
        menuChoice = Number(prompt(
`      HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Vui lòng chọn (1-7):`
            )
        );

        if (menuChoice === 1) {
            let inputBooks = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
            let newBookList = inputBooks.split(",").map(item => item.trim());
            bookList = bookList.concat(newBookList);
            alert(`Đã thêm ${newBookList.length} cuốn sách mới.`);
        }

        else if (menuChoice === 2) {
            console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
            for (let i = 0; i < bookList.length; i++) {
                console.log(`${i + 1}. ${bookList[i]}`);
            }
            alert("Danh sách đã được in ra console (F12).");
        }

        else if (menuChoice === 3) {
            let searchName = prompt("Nhập tên cuốn sách cần tìm:").trim().toLowerCase();
            let foundIndex = -1;

            for (let i = 0; i < bookList.length; i++) {
                if (bookList[i].toLowerCase() === searchName) {
                    foundIndex = i;
                    break;
                }
            }

            if (foundIndex !== -1) {
                alert(`Sách "${bookList[foundIndex]}" được tìm thấy tại vị trí số ${foundIndex + 1}.`);
            } else {
                alert(`Không tìm thấy sách "${searchName}" trong kho.`);
            }
        }

        else if (menuChoice === 4) {
            let oldBookName = prompt("Nhập tên sách cần sửa:");
            let updateIndex = bookList.indexOf(oldBookName);

            if (updateIndex !== -1) {
                let newBookName = prompt("Nhập tên mới:");
                bookList[updateIndex] = newBookName;
                alert("Cập nhật tên sách thành công.");
            } else {
                alert("Sách không tồn tại.");
            }
        }

        else if (menuChoice === 5) {
            bookList.reverse();
            console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
            for (let i = 0; i < bookList.length; i++) {
                console.log(`${i + 1}. ${bookList[i]}`);
            }
            alert("Thứ tự kệ sách đã được đảo ngược. Kiểm tra console.");
        }

        else if (menuChoice === 6) {
            bookList = bookList.concat(externalBooks);
            alert("Đã nhập kho từ nguồn khác thành công.");
        }

        else if (menuChoice === 7) {
            alert("Hẹn gặp lại!");
        }

        else {
            alert("Lựa chọn không hợp lệ!");
        }

    } while (menuChoice !== 7);
}