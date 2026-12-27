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

//scrivi funzione caricaRisorse che permette di caricare le risorse disponibili dal server e visualizzarle nella pagina risorse.html
function caricaRisorse() {
    const x=new XMLHttpRequest();
    x.onreadystatechange=function(){
        if(x.readyState==4 && x.status==200){
            const risorse=JSON.parse(x.responseText);
            const container=document.getElementById("risorseContainer");
            container.innerHTML="";

            risorse.forEach((risorsa) => {
                const card=document.createElement("div");
                card.className="card";

                const titolo=document.createElement("h3");
                titolo.className="titolo";
                titolo.textContent=risorsa.titolo;

                const descrizione=document.createElement("p");
                descrizione.className="descrizione";
                descrizione.textContent=risorsa.descrizione;

                card.appendChild(titolo);
                card.appendChild(descrizione);
                container.appendChild(card);
            });
        }
    };
    x.open("GET", "/api/resources", true);
    x.send();
}

bookButtons.forEach((bookButton) => {
    bookButton.addEventListener("click", async (event) => {
        event.preventDefault();

        const card = bookButton.closest(".card");
        const titolo = card.querySelector(".titolo").textContent.trim();
        const descrizione = card.querySelector(".descrizione").textContent.trim();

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

if (document.getElementById("risorseContainer")) {
    caricaRisorse();
}   