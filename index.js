
const button = document.getElementById("btn");
const passwordLength = document.getElementById("passwordLength");
const passwordDisplay= document.getElementById("password");
const copy = document.getElementById("copy");

function generatePassword(){

    const length = passwordLength.value;
    
    if(length < 1){
        alert("Password length cannot be less than 1");
        return;
    }

    if(length > 12){
        alert("Password length cannot be more than 12 ");
        return;
    }

    let password = "";
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcedfghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=";

    for(let i = 0; i < length; i++){
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordDisplay.value = password;
}

button.addEventListener("click", ()=>{
    generatePassword();
})

copy.addEventListener("click", () =>{
    navigator.clipboard.writeText(passwordDisplay.value)
    .then(() => alert("Copied Sucessfully"))
    .catch(err => alert("Failed to copy"));
})
