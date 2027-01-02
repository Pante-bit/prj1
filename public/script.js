const registrationButton = document.getElementById("registrationButton")
const loginButton = document.getElementById("loginButton")
const submitLoginButton = document.getElementById("submitLogin")
const submitRegistrationButton = document.getElementById("submitRegistration")
const personalButton = document.getElementById("personalButton")
const bookButtons = document.querySelectorAll(".bookButton")
const deleteButtons = document.querySelectorAll(".deleteButton")
const adminButton = document.getElementById("adminButton")
const aggiungiRisorsaButton = document.getElementById("aggiungiRisorsa");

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

    richiestaPost("/api/register", { username, email, password}, (status) => {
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

if(adminButton){
    adminButton.addEventListener("click", () => {
        window.location.href = "admin.html";
    });
}

//scrivi funzione caricaRisorse che permette di caricare le risorse disponibili dal server e visualizzarle nella pagina risorse.html
//caricaRegioni e aggiornaRegioni nel modulo 7: una spedisce la richiesta, l'altra aggiorna la pagina. Prima era tutto annidato in una sola.
//x locale e this nel gestore. Le slide usano una x globale. Appena lanci due richieste insieme (risorse e nome utente), 
//la seconda sovrascrive la prima. Con const x e this (che nell'handler è la richiesta, come nell'esempio aggiornaProvince) non succede.
//textContent per i testi. innerHTML = "" serve solo a svuotare la lista, come nella slide sul contenuto degli elementi.
//Il bottone nasce qui dentro e porta con sé l'id della risorsa. Usa setAttribute/getAttribute (modulo 6), e dentro prenota il this è il bottone cliccato. 
//Serve per sapere quale risorsa prenotare, cioè la colonna IDRisorsa. prenota per ora è p
//rovvisoria: mostra solo l'id, per verificare che il collegamento funzioni. Quella vera sarà il passo dopo.

//funzione creazione risorse se autenticato come admin, collegata a asmin.html
function aggiungiRisorsa() {
    
    alert("Aggiungo la risorsa"); //test per verificare che il bottone funzioni
    const titolo = document.getElementById("titolo").value;
    const descrizione = document.getElementById("descrizione").value;

    richiestaPost("/api/resources", { titolo, descrizione }, (status) => {
        if(status === 200){
            alert("Risorsa aggiunta con successo");
            window.location.href = "risorse.html";
        }
        else
            alert("Errore nell'aggiunta della risorsa, riprova" + status);
    });
}    


function caricaRisorse() {
    const x = new XMLHttpRequest();
    x.onreadystatechange = aggiornaRisorse;
    x.open("GET", "/api/resources");
    x.send();
}

//creo elementi html per ogni risorsa e li inserisco nella pagina. Creo un div con classe card, dentro ci metto titolo, descrizione, bottone prenota, data e ora.
function aggiornaRisorse() {
    if (this.readyState == 4 && this.status == 200) {
        const risorse = JSON.parse(this.responseText);
        const lista = document.getElementById("resourcesList");
        lista.innerHTML = "";

        risorse.forEach(function (risorsa) {
            const card = document.createElement("div");
            card.className = "card";

            const titolo = document.createElement("h3");
            titolo.className = "titolo";
            titolo.textContent = risorsa.titolo;

            const descrizione = document.createElement("p");
            descrizione.className = "descrizione";
            descrizione.textContent = risorsa.descrizione;

            const bottone = document.createElement("button");
            bottone.className = "bookButton";
            bottone.textContent = "Prenota";
            bottone.setAttribute("risorsa-id", risorsa.ID);
            bottone.addEventListener("click", prenota, false);

            const data= document.createElement("input");
            data.type="date";
            data.id="data-" + risorsa.ID; //evitiamo ambiguita per risorse diverse

            const oraInizio= document.createElement("input");
            oraInizio.type="time";
            oraInizio.id="OraInizio-" + risorsa.ID;

            const oraFine= document.createElement("input");
            oraFine.type="time";
            oraFine.id="OraFine-" + risorsa.ID;

            //inserisco elementi nella pagina
            card.appendChild(titolo);
            card.appendChild(descrizione);

            card.appendChild(data);
            card.appendChild(oraInizio);
            card.appendChild(oraFine);

            card.appendChild(bottone);
            lista.appendChild(card);
        });
    }
}

function prenota() {

    const idRisorsa = this.getAttribute("risorsa-id");

    const data = document.getElementById("data-" + idRisorsa).value;
    const oraInizio = document.getElementById("OraInizio-" + idRisorsa).value;
    const oraFine = document.getElementById("OraFine-" + idRisorsa).value;

    alert("Prenoto la risorsa: " + idRisorsa +
        " con data: " + data +
        " e orario: " + oraInizio + " - " + oraFine
    ); //allert prenotazione eseguita

    richiestaPost("/api/bookings",
        {idRisorsa, data, oraInizio, oraFine}, (status) => {
            if(status === 200){
                alert("Prenotazione avvenuta con successo");
                window.location.href = "mieRisorse.html"; //bho si puo anmche togliere
            }
            else
                alert("Errore nella prenotazione, riprova")
    });
}

function caricaPrenotazioni() {
    const x = new XMLHttpRequest();
    x.onreadystatechange = aggiornaPrenotazioni;
    x.open("GET", "/api/bookings");
    x.send();
}

function aggiornaPrenotazioni() {

    if (this.readyState == 4 && this.status == 200) { //richiesta completata con successo

        const prenotazioni = JSON.parse(this.responseText);
        const lista = document.getElementById("bookingsList");
        lista.innerHTML = "";

        prenotazioni.forEach(function (prenotazione) {
            const card = document.createElement("div");
            card.className = "card";

            const risorsa = document.createElement("p");
            risorsa.textContent = "Risorsa: " + prenotazione.titolo + " (ID: " + prenotazione.ID + ")"; //evitiamo ambiguita per risorse diverse

            const data= document.createElement("p");
            data.textContent="data: " + prenotazione.data; //evitiamo ambiguita per risorse diverse

            const orario= document.createElement("p");
            orario.textContent="Orario: " + prenotazione.oraInizio + " - " + prenotazione.oraFine;

            //creo bottone dinamico per la cancellazione
            const bottoneC = document.createElement("button");
            bottoneC.className = "deleteButton";
            bottoneC.textContent = "Cancella";
            bottoneC.setAttribute("prenotazione-id", prenotazione.ID);
            bottoneC.addEventListener("click", cancella, false);       

            //inserisco elementi nella pagina
            card.appendChild(risorsa);
            card.appendChild(data);
            card.appendChild(orario);
            lista.appendChild(card);
            card.appendChild(bottoneC);
        });
    }
}

function cancella() {
    alert("Cancello la prenotazione: " + this.getAttribute("prenotazione-id"));
    // Qui puoi aggiungere il codice per effettivamente cancellare la prenotazione
}



if (document.getElementById("aggiungiRisorsaButton"))
        aggiungiRisorsaButton.addEventListener("click", aggiungiRisorsa);


if (document.getElementById("bookingsList"))
    caricaPrenotazioni();

if (document.getElementById("resourcesList"))
    caricaRisorse();