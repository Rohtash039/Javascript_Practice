let h1 = document.querySelector('h1');


// function change(delay, color, nextcolorchange){
//     setTimeout(() =>{
//     h1.style.color = color;
//     if(nextcolorchange) nextcolorchange();
// }, delay);
// }



// change(1000, 'red', ()=>{
//      change(1000, ()=>{
//         change(1000, 'orange');
//      })
// })


// function savetoDb(data){
//     return new Promise((resolve, reject) =>{
//         let speed = Math.floor(Math.random() * 10);
//         if(speed>4) resolve("Suceess Data is saved");
//         else reject("failure weak connecton");
//     })
// }

// let request = savetoDb("apna");
// console.log(request);

// request
// .then(()=>{
//     console.log("Sucess is Saved");
// })
// .catch(()=>{
//     console.log("failure due to weak connection");
// })

// savetoDb("hello")
// .then((result) => {
//     console.log("data1 is saved");
//     console.log("result of sucess: ", result);
//     return savetoDb("hell");
// })
// .then( (result) => {
//     console.log("data 2 is saved");
//     console.log("result of sucess2: ", result);
// })
// .catch((error)=>{
//     console.log("failure to save the data");
//     console.log("error of promise: ", error);
// })


// async function greet(){
//     throw "some random error";
//     return "hello world!";
// }

// async function call(){
//     return "hello";
// }

// call()
// .then((result)=>{
//     console.log("Success");
//     console.log(result);
// })
// .catch((error)=>{
//     console.log("failed due to error");
//     console.log(error);
// })

// function change(color, delay){
//     return new Promise((resolve, reject) => { 
//         setTimeout(() => {
//         let num = Math.floor(Math.random()* 5);
//         if(num>3) reject("promise rejected due to number exceed");
//         h1.style.color = color;
//         console.log(`color changed to ${color}`);
//         resolve("promise is fullfilled");
//     }, 1000);
//     })
// }

// async function demo(){
//     try{
//         await change('red', 1000);
//         await change('blue', 1000);
//         await change('yellow', 1000);
//         await change('orange', 1000);
//     }
//     catch(error){
//         console.log("error caught ", error);
//     } 
//     let a=5;
//     console.log(a);
// }


let obj = {
    name: "Roshan",
    age: 23,
    marks: 90
};

let Json = JSON.stringify(obj);
console.log(Json);

// let a = JSON.parse(Json);
// console.log(a);

let json = '{"fact":"The normal body temperature of a cat is between 100.5 \u00b0 and 102.5 \u00b0F. A cat is sick if its temperature goes below 100 \u00b0 or above 103 \u00b0F.","length":136}';
console.log(json);

let jobj = JSON.parse(json);
console.log(jobj);



