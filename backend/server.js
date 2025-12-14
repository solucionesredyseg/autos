// Servidor Node.js con rutas CRUD de autos
const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();
app.use(cors());
app.use(express.json());
// Obtener todos los autos
app.get("/autos", (req, res) => {
db.all("SELECT * FROM autos", [], (err, rows) => {
  if (err) res.status(500).json({ error: err });
  else res.json(rows);
});
});
// Agregar auto nuevo
app.post("/autos", (req, res) => {
const { marca, modelo, año, placas } = req.body;
db.run(
"INSERT INTO autos (marca, modelo, año, placas) VALUES (?, ?, ?, ?)",
[marca, modelo, año, placas],
function (err) {
  if (err) res.status(500).json({ error: err });
  else res.json({ id: this.lastID });
}
);
});
// Editar auto
app.put("/autos/:id", (req, res) => {
const { marca, modelo, año, placas } = req.body;
const id = req.params.id;
db.run(
"UPDATE autos SET marca=?, modelo=?, año=?, placas=? WHERE id=?",
[marca, modelo, año, placas, id],
function (err) {
  if (err) res.status(500).json({ error: err });
  else res.json({ mensaje: "Auto actualizado" });
}
);
});
// Eliminar auto
app.delete("/autos/:id", (req, res) => {
const id = req.params.id;
db.run("DELETE FROM autos WHERE id=?", id, function (err) {
  if (err) res.status(500).json({ error: err });
  else res.json({ mensaje: "Auto eliminado" });
});
});
// Iniciar servidor
app.listen(3000, () => {
console.log("Servidor corriendo en http://localhost:3000");
});
