let inpt = document.querySelector('input');
let btn = document.querySelector('button');
let ul = document.querySelector('ul');

btn.addEventListener('click', function(){
    let li = document.createElement('li');
    li.innerText = inpt.value;

    let del = document.createElement('button');
    del.innerText = "delete";
    del.classList.add('delete');

    li.append(del);
    ul.append(li);
    console.log("Task Added Succesfully");
    inpt.value = "";
})

let del = document.querySelectorAll('.delete');
// for(delbtn of del){
//     delbtn.addEventListener('click', function(){ // this does not delete new items
//        let par = this.parentElement;
//        par.remove();
//        console.log("deleted");
//     })
// }

ul.addEventListener('click', function(){ // this function delete the new items using event bubbling
    // console.dir(event.target.nodeName);
    if(event.target.nodeName=="BUTTON"){
        let par = event.target.parentElement;
        par.remove();
        console.log('deleted');
    }
})
