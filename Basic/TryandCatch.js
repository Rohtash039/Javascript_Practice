console.log("hello");   
// console.log(a);
try{
    console.log(a);
}
catch(err){
    console.log("Variable a is not defined but after that remaning code will runs");
    console.log(err);
}
console.log("it can't run because a is not defined but it ahndle with try block");

// Arrow Functions

let sum = (a,b) => {
    console.log(a+b);
}
sum(2,3);

let cube = n => n*n*n;
console.log(cube(4));

let pow = (a,b) => (a**b);
console.log(pow(2,3)); // implicitly return the value

// SetTimeOut function return the value after the particular time

setTimeout(function(){
    console.log("Make your dreams your own");
}, 4000);

console.log("hi buddy");
console.log("hi buddy");
console.log("hi buddy");

// SetInterval function return the at the particular time and repeat the process it creates the id and we have to clear this id to stop this

let id = setInterval( () => {
    console.log("repeat this process");
}, 2000);

setTimeout(() => {
    console.log("Exit status");
    clearInterval(id);
}, 10000);


// Arrow function -> this keyword refer the parent object that calling this function
// Normal function -> this keyword refer the which object is calling that

const party = {
    Pname : "apna",
    roll: "worker",
    prop: this,
    getname: function(){
        console.log(this.Pname);
        console.log(this);
    },
    getroll: () => {
        console.log(this.roll);
        console.log(this);
    },

    getInfo1: function(){
        setTimeout( () => {
            console.log(this);
        }, 2000);
    },
    
    getInfo2: function(){
        setTimeout( function()  {
            console.log(this);
        }, 3000);
    }
}

party.getInfo1();
party.getInfo2();















