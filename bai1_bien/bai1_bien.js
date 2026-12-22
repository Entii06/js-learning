// Biến và cách khai báo
// Có ba cách khai khai báo là var, let và const
// var rất hay xảy ra lỗi vì nó là biến toàn cục dễ thay đổi nên không sử dụng nữa
// const khai báo hằng số có thể thay đổi phần tử trong bảng hoặc thuộc tính trong object chứ không được gán lại
// let dành cho những biến lưu giá trị thay đổi liên tục như sử dụng trong vòng lặp

// Example
const info = { name: "Enti", age: 20, major: "Software Engineer" };
info.name = "Nhut Tien";
console.log(info); // { name: "Nhut Tien", age: 20, major: "Software Engineer" } name changed

info = { name: "Brain", age: 21, major: "Information Technology" }; // We will see Typeerror
console.log(info);
