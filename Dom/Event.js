let btns = document.querySelector('button');

// for(btn of btns){
//     // btn.onclick = sayhello;
//     // btn.onclick = sayname;
//      btn.onmouseenter = function(){
//         console.log("you hover on the button");
//     }

//     btn.addEventListener("click", sayhello);
//     btn.addEventListener("click", sayname);
// }

// function sayhello(){
//     alert('hello');
// }

// function sayname(){
//     alert("name is")
// ;}


// btns.addEventListener("click", function(){
//     console.log(this);
//     console.log(this.innerText);
//     this.style.backgroundColor = "red";
//     console.log(event);
// })

let inpt = document.querySelector("input");
// inpt.addEventListener("keydown", function(){
//     console.log("key was pressed");
// })

// inpt.addEventListener('keyup', function(){
//     console.log(event.key);
//     console.log(event.code);
//     console.log("key is released");
// })

let form = document.querySelector('form');
form.addEventListener('submit', function(){
    event.preventDefault();
    // alert('form submited');
    // console.log("success");

    // console.log(form.elements[0]);
    // console.log(this.elements[0].value);
})

inpt.addEventListener('change', function(){ // it occurs when major change in value
    console.log("change event occur");
    console.log(this.value);
})

inpt.addEventListener('input', function(){ // it tracks when small change in value
    console.log("input event occur");
    console.log(this.value);
})


// Event Bubbling

let div = document.querySelector('div');
let ul = document.querySelector('ul');
let li = document.querySelector('li');

div.addEventListener('click', function(){
    event.stopImmediatePropagation();
    console.log("div was clicked");
})
ul.addEventListener('click', function(){
    event.stopImmediatePropagation();
    console.log("ul was clicked");
})
li.addEventListener('click', function(){
    event.stopImmediatePropagation();
    console.log("li was clicked");
})


