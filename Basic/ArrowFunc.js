let sum = (a,b) =>  console.log(a+b);
sum(2,3);

console.log("hi there!");
setTimeout( () => {
    console.log("Apna college");
}, 4000);

let id = setInterval( () => {
    console.log("hello");
}, 2000);

console.log("hello");

let arr = [1,2,3,4,5];
arr.forEach(function (el) {
    console.log(el);
});

let newarr = arr.map( (el) => {
    console.log(el*2);
})

// function add(a, b){
//     console.log(a+b);
// }
// let s = arr.map(add(el, el+1));

let mx = arr.reduce((max, el) => {
    if(el>max) return el;
    else return max;
})
console.log(mx);

let data  = {
    name: "Roshan",
    age: 23,
    class: 9,
    subjects: ["hindi", "english", "math"],
    password: "abc"
};