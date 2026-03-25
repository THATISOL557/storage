// let nameInput = document.querySelector('input');
// let btn = document.querySelector('button');
// let form = document.querySelector('#welcome-form');
// let span = document.querySelector('#span-name');


// btn.addEventListener('click', () =>{
//     let name = nameInput.value;
//     localStorage.setItem('name', name);
//     checkForm();
// });

// function checkForm() {
//     let userExists = 'name' in localStorage;
//     if(userExists){
//         form.classList.add('hidden');
//         span.innerText = localStorage.getItem('name');
//     }
// }


// let user = {
//     name : 'shiva',
//     email : 'shiva@gmail.com'
// }

// localStorage.setItem('user', JSON.stringify(user));
// console.log(localStorage.getItem('user'));
// console.log(JSON.parse(localStorage.getItem('user')));


let increment = document.querySelector('#increment');
let decrement = document.querySelector('#decrement');
let counterDiv = document.querySelector('#counter');

increment.addEventListener('click', () => {
    let counter = parseInt(sessionStorage.getItem('counter')) || 0;
    counter = counter + 1;
    sessionStorage.setItem('counter', counter);
    updateCounter();
})

decrement.addEventListener('click', () => {
    let counter = parseInt(sessionStorage.getItem('counter')) || 0;
    if(counter > 0) {
    counter = counter - 1;
    sessionStorage.setItem('counter', counter);
    updateCounter();
    }
})

function updateCounter() {
    let counter = parseInt(sessionStorage.getItem('counter')) || 0;
    counterDiv.innerText = counter;
}

updateCounter() 

// localStorage.setItem('name', 'yash');
// for(let i = 0; i<localStorage.length; i++){
//     const key = localStorage.key(i);
//     const value = localStorage.getItem(key);
//     console.log(key, value);
// }

