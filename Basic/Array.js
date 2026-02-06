let arr = ["string", 45, 6.7, true, "string", null, undefined];
console.log(arr.length);
console.log(arr.push(546));
console.log(arr.pop());
console.log(arr.length);
console.log(arr.unshift("good day"));
console.log(arr.shift());

console.log(arr.indexOf("string"));
console.log(arr.includes("green"));
console.log(arr.includes(45));

let array = ["blue", 'yellow', 'red', 'green', 'white'];
console.log(array);
console.log(arr.concat(array));
console.log(array.concat(arr));
// console.log(array.reverse());


console.log(array.slice(2));
console.log(array.slice(1,4));
console.log(array.slice(-2));

console.log(array.splice(4));
console.log(array.splice(0,1));
console.log(array.splice(0,1, "black", "grey"));


console.log(array.sort());

const num = [1,3,4,5];
