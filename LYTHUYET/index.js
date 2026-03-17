/*

BROWSER STORAGE:
- Dịch vụ cho phép lưu trữ dữ liệu phía trên trình duyệt web
    Cung cấp 3 kiểu lưu dữ liệu
    1. Local Storage
        + Dung lượng lưu: 5-10MB. (1MB=1024KB)
        1 ảnh trong máy tính: khoảng 100KB
        + Dữ liệu khi lưu (đóng trình duyệt, tắt máy) thì dữ liệu không bị mất!
    2. Session Storage
        + Dung lượng lưu: 5-10MB
        + Phiên làm việc: khi đóng trình duyệt, tắt máy thì dữ liệu bọ mất

    3. Cookies
        + Có thể set được thời gian tồn tại

    **********************
- CÁCH LƯU TRỮ DỮ LIỆU.
I - LƯU: localStorage.setItem(TÊN_KEY, VALUE)

Dối với dữ liệu là mảng hoặc object khi lưu phải chuyển sang định dạng JSON
JSON.stringify(DỮ LIỆU)

*/
let fullName = "Nguyễn Văn Trụ";
localStorage.setItem("fullName", fullName);
let age = 18;
localStorage.setItem("age", age);
let students= ["Thu", "Hồng", "Huyền"];
localStorage.setItem("STUDENTS",JSON.stringify(students));

let products = [
    {
        id: 1,
        name: "sản phẩm 1",
    },
    {
        id: 2,
        name: "sản phẩm 2"
    }
]

localStorage.setItem("products", JSON.stringify(products))