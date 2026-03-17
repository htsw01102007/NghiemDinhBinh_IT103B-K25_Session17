/*

LẤY DỮ LIỆU
localStorage.getItem("TÊN KEY");
đối với mảng hoặc object khi lấy về phải chuyển từ định dạng JSON sang định dạng ban đầu của nó
JSON.parse(GIÁ TRỊ LẤY VỀ);

******************************
XÓA DỮ LIỆU
1. Xóa từng key
    localStorage.removeItem("TÊN KEY");
2. Xóa hết
    localStorage.clear()
*/
let age = localStorage.getItem("age");
console.log(age);

let fullName = localStorage.getItem("fullName");
console.log(fullName);

let products = JSON.parse(localStorage.getItem("products"));
console.log(products);

