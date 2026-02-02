let isLoggedIn = false;
let failedAttempts = 0;

while (failedAttempts < 3) {
    if (isLoggedIn === true) { break; }

    let username = prompt("Nhập tài khoản (admin):");

    if (username !== "admin") {
        alert("Sai Tài khoản!");
        failedAttempts = failedAttempts + 1;
    } else {
        let password = prompt("Nhập mật khẩu (12345):");
        if (password !== "12345") {
            alert("Sai Mật khẩu!");
            failedAttempts = failedAttempts + 1;
        } else {
            alert(`Xin chào ${username}, đăng nhập thành công!`);
            isLoggedIn = true;
        }
    }

    if (failedAttempts === 3) {
        alert("Tài khoản đã bị khóa do nhập sai 3 lần.");
    }
}

if (isLoggedIn === true) {
    let isRunning = true;

    while (isRunning === true) {
        let menuDisplay = `CHỌN CHỨC NĂNG:
1. Phân loại sách (Chẵn/Lẻ)
2. Sơ đồ kho (Lưới)
3. Dự toán phí bảo trì
4. Tìm mã may mắn
5. Thoát`;

        let choice = parseInt(prompt(menuDisplay));

        switch (choice) {
            case 1:
                console.log(`--- CHỨC NĂNG 1: PHÂN LOẠI SÁCH ---`);
                let totalBooks = 0;
                let evenCount = 0;
                let oddCount = 0;
                let bookId = -1;

                while (bookId !== 0) {
                    bookId = parseInt(prompt("Nhập mã sách (0 để dừng):"));
                    if (bookId !== 0) {
                        totalBooks = totalBooks + 1;
                        if (bookId % 2 === 0) {
                            evenCount = evenCount + 1;
                        } else {
                            oddCount = oddCount + 1;
                        }
                    }
                }
                console.log(`Tổng số: ${totalBooks} cuốn.`);
                console.log(`Sách khoa học (Chẵn): ${evenCount} cuốn.`);
                console.log(`Sách nghệ thuật (Lẻ): ${oddCount} cuốn.`);
                break;

            case 2:
                console.log(`--- CHỨC NĂNG 2: SƠ ĐỒ KHO ---`);
                let rows = parseInt(prompt("Nhập số hàng:"));
                let cols = parseInt(prompt("Nhập số cột:"));

                for (let i = 1; i <= rows; i = i + 1) {
                    let line = "";
                    for (let j = 1; j <= cols; j = j + 1) {
                        let position = `[${i}-${j}]`;
                        if (i === j) {
                            position = `${position}(Ưu tiên)`;
                        }
                        line = `${line}${position}   `;
                    }
                    console.log(line);
                }
                break;

            case 3:
                console.log(`--- CHỨC NĂNG 3: DỰ TOÁN PHÍ ---`);
                let quantity = parseInt(prompt("Số lượng sách:"));
                let costPerBook = parseInt(prompt("Phí 1 cuốn hiện tại:"));
                let years = parseInt(prompt("Số năm dự toán:"));

                for (let n = 1; n <= years; n = n + 1) {
                    costPerBook = costPerBook + (costPerBook * 10 / 100);
                    let totalCost = quantity * costPerBook;
                    console.log(`Năm thứ ${n}: Phí/cuốn = ${costPerBook.toFixed(0)}đ -> Tổng = ${totalCost.toFixed(0)}đ`);
                }
                break;

            case 4:
                console.log(`--- CHỨC NĂNG 4: MÃ MAY MẮN ---`);
                let limit = parseInt(prompt("Nhập giới hạn N:"));
                let count = 0;
                let list = "";

                for (let k = 1; k <= limit; k = k + 1) {
                    if (k % 3 === 0 && k % 5 !== 0) {
                        list = `${list}${k}, `;
                        count = count + 1;
                    }
                }
                console.log(`Các mã may mắn tìm được: ${list}`);
                console.log(`Tổng cộng có: ${count} mã.`);
                break;

            case 5:
                alert(`Hệ thống đang đăng xuất...`);
                isRunning = false;
                break;

            default:
                alert(`Lựa chọn ${choice} không hợp lệ!`);
        }
    }
}