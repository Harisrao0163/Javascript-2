
// const myarry= [0,1,2,3,4,5,6]
// const hello=["haris","owais"]
// const arry2=new Array(1,2,3,4)

// console.log(myarry[1]);
// console.log(hello[""]);

// Ternary Operator
// let marks = 90;
// let result = marks >=90 ? "pass" : "fail";
// console.log(result);

// // Destructuring

// let obj={
//     name:"Haris",
//     age:"21"
// };
// const{name,age}=obj;
// console.log(name);
// console.log(age);

// setTimeout()

// console.log("start");
// setTimeout(()=>{
//     console.log("middle");
// },3000);
// console.log("end");

//setInterval()

let hi = setInterval(()=>{
    console.log("hello");
},2000);
clearInterval(hi);

let today=  new Date();
console.log(today.getMonth());

// let error=  new Error("this is an error");
// console.log(error.message);

// let age = 15;

// if (age < 18) {
//     throw new Error("You are not eligible");
// }

let a = 100;
let b = 100n;

console.log(a === b);
