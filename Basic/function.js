function print(name, age){
    console.log(`${name} is ${age} years old`);
}


print("Sourabh", 45);
print("Roshan");
function sum(a, b){
    return a + b;
}

// let num = sum(2,3);
// // console.log(num);


function rolldice(){
    let dicenum = Math.floor(Math.random() * 6) + 1;
    console.log(dicenum);

}

// rolldice();
// rolldice();
// rolldice();
// rolldice();


function mult(num){
    for(let i=1; i<=10; i++){
        console.log(num*i);
    }
}

mult(5);

let sub = function(first, second){
    return first - second;
}

console.log(sub(5,4));

let hello = function(){
    console.log("good day");
}

hello();

function highorderFunc(func, name, age){
    if(age > 18){
        func();
    }
    else{
        console.log(`${name} not allowed to vote`);
    }
}


highorderFunc(function() {console.log("You are eligible to vote")}, "Hemath", 90);
highorderFunc(hello, "Sun", 100);

function newf(fun, nam){
    if(nam=="shradha"){
        return fun();
    }
}

console.log(newf(() => {console.log("Live long");}, "shradha"));


// Methods are those that defines inside the objects or that function performs in the object

let student = {
    roll_no: 34,
    Name: "Radhe Shyam",
    marks: 100,
    purpose(){
        console.log("Rate ja Radhe Radhe");
    }
}

student.purpose();
console.log(student.Name);

let Class = {
    count: 34,
    number: 56,
    avg: 89,
    getInfo(){
        console.log(this.count, this.number, this.avg);
    }
}
Class.getInfo();