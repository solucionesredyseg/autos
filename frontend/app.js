const url = "http://localhost:3000/autos";
let editando = false;
let idEditar = null;
// Cargar autos al iniciar
document.addEventListener("DOMContentLoaded", cargarAutos);
// Guardar o actualizar
document.getElementById("formAuto").addEventListener("submit", async (e) => {
e.preventDefault();
const datos = {
  marca: marca.value,
  modelo: modelo.value,
  año: año.value,
  placas: placas.value,
};
if (editando) {
   await fetch(`${url}/${idEditar}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
});
editando = false;
idEditar = null;
} else {
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
}
formAuto.reset();
cargarAutos();
});
// Mostrar autos
async function cargarAutos() {
const res = await fetch(url);
const autos = await res.json();
tablaAutos.innerHTML = "";
autos.forEach(a => {
tablaAutos.innerHTML += `
<tr>
  <td>${a.marca}</td>
  <td>${a.modelo}</td>
  <td>${a.año}</td>
  <td>${a.placas}</td>
  <td>
  <button onclick="editar(${a.id}, '${a.marca}', '${a.modelo}', '${a.año}', '${a.placas}')">Editar</button>
  <button onclick="eliminar(${a.id})">Eliminar</button>
  </td>
</tr>
`;
});
}
// Activar edición
function editar(id, marcaC, modeloC, añoC, placasC) {
marca.value = marcaC;
modelo.value = modeloC;
año.value = añoC;
placas.value = placasC;
editando = true;
idEditar = id;
}
// Eliminar auto
async function eliminar(id) {
await fetch(`${url}/${id}`, { method: "DELETE" });
cargarAutos();
}
