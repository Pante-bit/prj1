const registrationButton = document.getElementById("registrationButton")
const loginButton = document.getElementById("loginButton")
const submitLoginButton = document.getElementById("submitLogin")
const submitRegistrationButton = document.getElementById("submitRegistration")
const personalButton = document.getElementById("personalButton")
const bookButton = document.getElementById("bookButton")
const deleteButton = document.getElementById("deleteButton")

if(loginButton)
{
    loginButton.addEventListener("click", async () => {
        window.location.href = "login.html";
    });
}

if(submitLoginButton){
    submitLoginButton.addEventListener("click", async () => {
    const loginIdentifier = document.getElementById("loginIdentifier").value; //uso una sola variabile per email e username
    const password = document.getElementById("password").value;

    const response = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            loginIdentifier,
            password
        })
    });
    const data = await response.json();
    alert(data.message);

    if(data.success){
        window.location.href = "risorse.html";
    }
});
}

if(registrationButton){
    registrationButton.addEventListener("click", () => {
        window.location.href = "register.html";
    });
}

if(submitRegistrationButton){
    submitRegistrationButton.addEventListener("click", async () => { 

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const ruolo = document.getElementById("ruolo").value;

    const response = await fetch("/api/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            email,
            password,
            ruolo
        })
    });
    const data = await response.json();
    alert(data.message);

    if(data.success){
        window.location.href = "risorse.html";
    }
});
}

if(personalButton){
    personalButton.addEventListener("click", () => {
        window.location.href = "mieRisorse.html";
    });
}

if(bookButton){

}

if(deleteButton){
    
}

//id numerico che incrementa
//username dopo registrazione
//login con (username o email) e password
//scelta ruolo nella registrazione 
//utente id, username, email, password, ruolo

//risorse id, nome, descrizioni, attiva
//(aule, laboratori, sale, campi)
//prenotazione id, userId, data, oraInizio, oraFine