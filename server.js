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

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/resources", (req, res) => {});
app.get("/api/myBookings", (req, res) => {});

const fs = require("fs"); //creare utenti persistenti
let utenti = []
try{
  utenti = JSON.parse(
    fs.readFileSync(
      "users.json",
      "utf8"
    )
  );
} catch {
  utenti = [];
}

//ricevi username+emil+password+ruolo
//sono validi?
//hash della psw
//salvi utente nel database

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
    "users.json",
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
const bcrypt = require('bcrypt');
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
}


//ora che ha fatto login, ricevi data e orario
//controlla se disponibile e inserisci nel  database 

app.post("/api/bookings", (req, res) => {});

app.delete("/api/bookings/:id", (req, res) => {});

app.listen(3000, () => {
  console.log(`Server attivo sulla porta 3000`);
});