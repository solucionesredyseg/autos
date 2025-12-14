// Conexión a SQLite y creación de tabla 'autos'
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database/autos.db", (err) => {
if (err) {
  console.log("Error al conectar a la base de datos", err);
} else {
  console.log("Base de datos conectada correctamente");
}
});
// Crear tabla si no existe
db.run(`
CREATE TABLE IF NOT EXISTS autos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  marca TEXT,
  modelo TEXT,
  año TEXT,
  placas TEXT
)
`);
module.exports = db;