// Kieu du lieu nguyen thuy
// Number
let age = 20;
// String
let name = "Ntien";
// Boolean
let isLoggedIn = true;
// Undefined
let x;
console.log(x); // undefined
// Null
let a = null;

// Kieu du lieu tham chieu (dung con tro)
let user1 = { name: "Tien", age: 20, skill: "Sleep" };
let user2 = user1;
// neu dung nhu vay thi user1 va user2 cung tro vao 1 dia chi
user2.name = "Enti";
console.log(user1);
// thi se in ra {name:"Enti", age: 20, skill: "Sleep"}
