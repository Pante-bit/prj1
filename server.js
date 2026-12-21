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
const session = require("express-session");
const bcrypt = require("bcrypt");
const sqlite = require("sqlite");
const sqlite3 = require("sqlite3");

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use(session({ secret: "chiave-segreta" }));

//database persistente

let db;
(async () => {
  db = await sqlite.open({
    filename: "./database.db",
    driver: sqlite3.Database
  });
  
  //crea tabella utenti sql
  await db.run(`CREATE TABLE IF NOT EXISTS users (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    ruolo TEXT NOT NULL DEFAULT 'user'
  )`);
  
  //creo admin
  const admin = await db.get("SELECT * FROM users WHERE username = ?", ["admin"]);
  if (!admin) {
    const hashed = await bcrypt.hash("admin", 10);
    await db.run("INSERT INTO users (username, email, password, ruolo) VALUES (?, ?, ?, ?)", 
      ["admin", "admin@example.com", hashed, "admin"]);
  }
   console.log("Database pronto!");
})();

//creo middleware, controlli tra host e server con autentificazioni

function isAuthenticated(req, res, next) {
  if (req.session.username) {
    return res.status(401).send("Non sei autenticato, fai il login");
  }
  next();
}
//se non trova username, user senza login, 401, return
//altrimenti next, controlli se e admin
  
function isAdmin(req, res, next) {
  if (req.session.ruolo !== "admin") {
    return res.status(403).send("Non sei autorizzato");
  }
  next();
}
//controlla variabile utenti
app.post("/api/register", async (req, res) => {
  const {username, email, password, ruolo} = req.body;

  //se maca datp, errore

  if (!username || !email || !password) {
    return res.status(400).send("Compila tutti i campi");}

  //hash della pasword
  const hashed = await bcrypt.hash(password, 10);

  //sessioni  
  //nuovi utenti sono user non admin
   
  await db.run("INSERT INTO users (username, email, password, ruolo) VALUES (?, ?, ?, ?)",
    [username, email, hashed, "user"]
  );
  
  const utente = await db.get("SELECT * FROM users WHERE username = ?", [username]);
  req.session.userId = utente.id;
  req.session.username = username;
  req.session.ruolo = "user";
  res.send("Registrazione completata");
});


app.post("/api/login", async (req, res) => {
  const { loginIdentifier, password } = req.body;
  const utente = await db.get("SELECT * FROM users WHERE username = ? OR email = ?", [loginIdentifier, loginIdentifier]);
  //confronta senza decifrare hash
  if (utente && await bcrypt.compare(password, utente.password)){
    req.session.userId = utente.id;
    req.session.username = utente.username;
    req.session.ruolo = utente.ruolo;
    return res.send("Login effettuato");
  }
  res.status(401).send("Username o password errati");

});


//logout
app.post("/api/logout", (req, res) => {
  req.session.userId = null;
  req.session.username = null;
  req.session.ruolo = null;
  res.send("Logout effettuato");
});

//who am i?
app.get("/api/me", (req, res) => {
  res.json({username: req.session.username, ruolo: req.session.ruolo
  });
});


//prenotazioni

//crea tabella risorse prenotabili
await db.run(`CREATE TABLE IF NOT EXISTS resources (
  ID INTEGER PRIMARY KEY AUTOINCREMENT,
  titolo TEXT NOT NULL,
  descrizione TEXT NOT NULL,
  disponibilita INTEGER NOT NULL DEFAULT 1
    CHECK(disponibilita IN (0, 1))`); //disponibile=1, non disponibile=0, non esiste bool

//crea tabella prenotazioni
await db.run(`CREATE TABLE IF NOT EXISTS bookings (
  ID INTEGER PRIMARY KEY AUTOINCREMENT,
  IDutente INTEGER NOT NULL,
  FOREIGN KEY(IDutente) REFERENCES users(ID),
  IDRisorsa INTEGER NOT NULL,
  FOREIGN KEY(IDRisorsa) REFERENCES resources(ID),
  date TEXT NOT NULL,
  oraInizio TEXT NOT NULL,
  oraFine TEXT NOT NULL`);

//mostra solo risorse prenotabili (disponibilita=1)

app.get("/api/resources", async (req, res) => {
  const resources = await db.get("SELECT * FROM resources WHERE ID=?" [id_risorsa]); //controllo se esiste
  const resources = await db.all("SELECT * FROM resources WHERE disponibilita = 1"); //controllo se disponibile
  res.json(resources);
});

app.get("/api/bookings", isAuthenticated, async (req, res) => {
});

app.post("/api/bookings", (req, res) => {
});

app.delete("/api/bookings/:id", (req, res) => {

});

app.listen(3000, () => {
  console.log(`Server attivo sulla porta 3000`);
});