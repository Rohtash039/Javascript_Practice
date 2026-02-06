// Javascript does not wait for perform these actions


let url = 'https://catfact.ninja/fact';

fetch(url) // return a promise
.then((response) => {
    // console.log(response);
    // console.log(response.json()) // it returns the promise in the form of javascript object that stores the value of respnose
    return response.json();
})
.then((data) =>{
    console.log("Data1: ", data);
    console.log("Data1 Fact: ", data.fact);
    return fetch(url);
})
.then((res) => {
    return res.json();
})
.then((data) => {
    console.log("Data2: ", data);
    console.log("Data2 Fact: ", data.fact);
})
.catch((error) => {
    console.log("eroor is : ", error);
})


// Aschyronous function

async function getFacts(){
    try{
        let res = await fetch(url);
        let data = await res.json();
        console.log(data);
    }
    catch(error){
        console.log("error is: ", error);
    }
    console.log(5);
}

// Axios


let btn = document.querySelector('button');
btn.addEventListener('click', async () => {
    let res = await getfact();
    console.log(res);
    let p = document.querySelector('p');
    p.innerText = res.fact;

})
async function getfact(){
    try{
        let res = await axios.get(url);
        return res.data;
    }
    catch(error){
        return "No value appear";
    }
}


let url2 = 'https://dog.ceo/api/breeds/image/random';

btn.addEventListener("click", async ()=>{
    let link = await getImag();
    console.log(link);
    let img = document.querySelector('img');
    img.setAttribute('src', link);
    
})

async function getImag(){
    try{
        let img = await axios.get(url2);
        return img.data.message;
    }
    catch(error){
        console.log(error)
        return "No Image found";
    }
}

// headers as Additional Information
let url3 = 'https://icanhazdadjoke.com/';

async function getJokes(){
    const config = { headers: {Accept: 'application/json'}};
    let joke = await axios.get(url3, config);
    console.log(joke.data);
}

// Query strings

let url4 = 'http://universities.hipolabs.com/search?name='
let country = 'India';
async function getname(){
    let res = await axios.get(url4+country);
    console.log(res);
}


