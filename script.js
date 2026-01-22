
let showFirstName = document.getElementById('showFirstName');
let showLastName = document.getElementById('showLastName');
let showEmail = document.getElementById('showEmail');

let showAddress = document.getElementById('showAddress');
let showCity = document.getElementById('showCity');
// let showState = document.getElementById('showState');
let showZip = document.getElementById('showZip');

let submitBtn = document.getElementById('submitbtn');


submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
    
    let firstName = document.getElementById('inputFirstName').value;
    let lastName = document.getElementById('inputLastName').value.trim();
    let email = document.getElementById('inputEmail').value;
    let passWord = document.getElementById('inputPassword').value;
    let address = document.getElementById('inputAddress').value;
    let city = document.getElementById('inputCity').value;
    // let state = document.getElementById('inputState').value;
    let zip = document.getElementById('inputZip').value;
    
    
    showFirstName.textContent = firstName.replace(firstName.charAt(0), firstName.charAt(0).toUpperCase());
    showLastName.textContent = lastName.replace(lastName.charAt(0), lastName.charAt(0).toUpperCase())
    showEmail.textContent = email;
    showAddress.textContent = address;
    showCity.textContent = city;
    // showState.textContent = state;
    showZip.textContent = zip;

    inputFirstName.value = '';
    inputLastName.value = '';
    inputEmail.value = '';
    inputPassword.value = '';
    inputAddress.value = '';
    inputCity.value = '';
    inputZip.value = '';
    
})