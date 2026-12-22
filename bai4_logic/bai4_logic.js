// Toan tu so sanh == va ===
// === so sanh du lieu va kieu gia tri
console.log(5 === 5); //true
console.log(5 === "5"); //false

// == so sanh du lieu va tu dong ep kieu
console.log(5 == "5"); //true tu dong ep kieu
console.log(0 == false); //true

// ?? nhay sang ve phai neu ve trai la null hoac undefined
const name = null;
const myName = name ?? "Chua co ten";
console.log(myName); // Chua co ten

// ?. xem thuoc tinh cua object co ton tai khong no se tra ve undefined thay vi TypeError
const followerCount = userData?.stats?.followers ?? 0;
