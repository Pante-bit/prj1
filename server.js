//registrarsi  POST /api/register 
//fare login  POST /api/login
//vedere lista risorse  GET /api/resources (GET rourses/:id per dettagli)
//prenotare risorse  POST /api/bookings
//vedere prenotazioni  GET /api/(my)Bookings
//cancellare prenotazioni  DELETE /api/bookings/:id

//crea risorsa POST /resources
//modifica risorsa  POST /resorces/:id
//elimina risorsa  DELETE /resources/:id
//visualizza prenotazioni  GET /bookings

const express = require("express");
const path = require("path");
const app = express();
const usersFile = path.join(__dirname, "users.json");
const bookingsFile = path.join(__dirname, "prenotazioni.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/resources", (req, res) => {});
app.get("/api/myBookings", (req, res) => {});

const fs = require("fs"); //creare utenti persistenti
let utenti = []
try{
  utenti = JSON.parse(
    fs.readFileSync(
      usersFile,
      "utf8"
    )
  );
} catch {
  utenti = [];
}

let prenotazioni = [];
try {
  prenotazioni = JSON.parse(
    fs.readFileSync(bookingsFile, "utf8")
  );
} catch {
  prenotazioni = [];
}

app.post("/api/register", (req, res) => {
  const { 
    username,
    email, 
    password, 
    ruolo
  } = req.body;
  const nuovoId = utenti.length + 1;

  utenti.push({
    id: nuovoId,
    username,
    email,
    password,
    ruolo
  });

  fs.writeFileSync(
    usersFile,
    JSON.stringify(
      utenti,
      null,
      2
    )
  );

  res.json({
    success: true,
    message: "Utente registrato"
  });
});


app.post("/api/login", (req, res) => {
  const {loginIdentifier, password} = req.body;
  const utente = utenti.find(
    u=> (u.email == loginIdentifier ||
    u.username == loginIdentifier) &&
    u.password == password
  );

  if(utente){
    res.json({
      success: true,
      message: "Login effettuato"
    });
  }
  else {
    res.json({
      success: false,
      message: "Credenziali non valide"
    });
  }
});


//hash è un random fino a 99999999?
//e associ al username
//npm install bcrypt

/*const bcrypt = require('bcrypt');
const saltRounds = 10;
async function hashPassword(password){ //crea hash da psw
  return await bcrypt.hash(password, saltRounds);
}

async function createUser(username, password){ //funzione che associa username e password hashed
  const passwordHash = await hashPassword(password);

  const user = { //crea oggetto user
    username: username,
    passwordHash: passwordHash
  };
  //salva oggetto nel database
}
async function verifyPassword(inputPassword, storedHash){
  const math = await bcrypt.compare(inputPassword, storedHash);
  return match;
}*/


//ora che ha fatto login, ricevi data e orario
//controlla se disponibile e inserisci nel  database 

app.post("/api/bookings", (req, res) => {
  const {
    utente,
    titolo,
    descrizione
  } = req.body;

  if (!utente || !titolo || !descrizione) {
    return res.status(400).json({
      success: false,
      message: "Dati della prenotazione incompleti"
    });
  }

  prenotazioni.push({
    id: prenotazioni.length + 1,
    utente,
    titolo,
    descrizione
  });

  fs.writeFileSync(
    bookingsFile,
    JSON.stringify(
      prenotazioni,
      null,
      2
    )
  );

  res.json({
    success: true,
    message: "Prenotazione registrata"
  });
});

app.delete("/api/bookings/:id", (req, res) => {

});

app.listen(3000, () => {
  console.log(`Server attivo sulla porta 3000`);
});