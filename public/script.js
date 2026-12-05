const registrationButton = document.getElementById("registrationButton")
const loginButton = document.getElementById("loginButton")
const submitLoginButton = document.getElementById("submitLogin")
const submitRegistrationButton = document.getElementById("submitRegistration")
const personalButton = document.getElementById("personalButton")
const bookButtons = document.querySelectorAll(".bookButton")
const deleteButtons = document.querySelectorAll(".deleteButton")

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
    //const data = await response.json();
    //alert(data.message);

    //if(data.success){
    //    localStorage.setItem(
    //        username,
    //        loginIdentifier
   //     );
    //    window.location.href = "risorse.html";
    //}
    alert("Login effettuato con successo");
    if(status === 200){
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
    //const data = await response.json();
    //alert(data.message);

    //if(data.success){
    //    localStorage.setItem(username, loginIdentifier);
    //    window.location.href = "risorse.html";}
    alert("Registarzione avvenuta con successo");
    if(status === 200){
       window.location.href = "risorse.html";
    }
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