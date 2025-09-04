const inputEmail = document.querySelector('#email');
let button = document.querySelector('#button');

button.addEventListener('click',(event)=>{
    event.preventDefault();
    validateEmail(inputEmail.value);

});

function validateEmail(email){
    let expReg = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;

    if (expReg.test(email) == true){
        inputEmail.style.border = '1px solid hsl(223, 87%, 63%)';
        error.style.visibility = 'hidden';
        imputEmail.value = '';
    }else{
        inputEmail.style.border = '1px solid red';
        error.style.visibility = 'visible';
    }
}