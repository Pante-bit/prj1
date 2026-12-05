const registrationButton = document.getElementById("registrationButton")
const loginButton = document.getElementById("loginButton")
const submitLoginButton = document.getElementById("submitLogin")
const submitRegistrationButton = document.getElementById("submitRegistration")
const personalButton = document.getElementById("personalButton")
const bookButtons = document.querySelectorAll(".bookButton")
const deleteButtons = document.querySelectorAll(".deleteButton")

function richiestaPost(url, dati, callback) { //mod 7 slide
    const x = new XMLHttpRequest();
    x.onreadystatechange = function () {
        if (x.readyState == 4) {              // risposta arrivata (DONE)
            callback(x.status);
        }
    };
    x.open("POST", url); //crea richiesta POST
    x.setRequestHeader("Content-Type", "application/json"); //assegna valor aheader 
    x.send(JSON.stringify(dati)); //invia richiesta http con dati in formato JSON
}

if(loginButton)
{
    loginButton.addEventListener("click", async () => {
        window.location.href = "login.html";
    });
}

if(submitLoginButton){
    submitLoginButton.addEventListener("click", () => {
    const loginIdentifier = document.getElementById("loginIdentifier").value; //uso una sola variabile per email e username
    const password = document.getElementById("password").value;

    richiestaPost("/api/login", { loginIdentifier, password }, (status, testo) => {
        if(status === 200){
            alert("Login effettuato con successo");
            window.location.href = "risorse.html";
        }
        else
            alert("Credenziali errate, riprova");
    });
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

    richiestaPost("/api/register", { username, email, password, ruolo }, (status) => {
        if(status === 200){
            alert("Registarzione avvenuta con successo");
            window.location.href = "risorse.html";
        }
        else
            alert("Errore nella registrazione, riprova");
    });
    });
}

if(personalButton){
    personalButton.addEventListener("click", () => {
        window.location.href = "mieRisorse.html";
    });
}

bookButtons.forEach((bookButton) => {
    bookButton.addEventListener("click", async (event) => {
        event.preventDefault();

        const card = bookButton.closest(".card");
        const titolo = card.querySelector(".titolo").textContent.trim();
        const descrizione = card.querySelector(".descrizione").textContent.trim();
        const utente = localStorage.getItem(username);

        if (!utente) {
            alert("Devi effettuare il login prima di prenotare");
            window.location.href = "login.html";
            return;
        }

        try {
            const response = await fetch("/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    utente,
                    titolo,
                    descrizione
                })
            });

            const data = await response.json();

            alert(data.message);

            if (response.ok && data.success) {
                window.location.href = "mieRisorse.html";
            }
        } catch (error) {
            console.error("Errore durante la prenotazione:", error);
            alert("Impossibile registrare la prenotazione");
        }
    });
});

deleteButtons.forEach((deleteButton) => {
    deleteButton.addEventListener("click", () => {
        window.location.href = "risorse.html";
    });
});

//id numerico che incrementa
//username dopo registrazione
//login con (username o email) e password
//scelta ruolo nella registrazione 
//utente id, username, email, password, ruolo

//risorse id, nome, descrizioni, attiva
//(aule, laboratori, sale, campi)
//prenotazione id, userId, data, oraInizio, oraFine