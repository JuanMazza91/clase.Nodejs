const express = require("express");
const app = express();
const PORT = 3000;
const productos = require("./data/productos.json");
app.use(express.json()); //para leer el json que manda el usuario o convierte un objeto en json
/* ----------METODO GET ------------*/
app.get("/productos", (req, res) => {
  res.status(200).json(productos);
});

app.listen(PORT, () => {
  console.log("Aplicacion");
});
/* ----------METODO PUT----------- */
app.put("/productos/:id", (req, res) => {
  // :id es un parametro que puede cambiar
  const { nombre, precio, stock } = req.body; // desectructuracion
  const { id } = req.params; // params es un objetos que trae los parametros de la url
  if (!nombre || precio === null || stock === null) {
    return res.status(400).json({ message: "Faltan datos" });
  }
  const indice = productos.findIndex((p) => p.id === id);
  const nuevoProducto = {
    id,
    nombre,
    precio,
    stock,
  };
  productos[indice] = nuevoProducto;
  res.status(200).json({ message: "Producto actualizado" });
});
/* -----------METODO POST----------- */
app.post("/productos", (req, res) => {
  const { nombre, precio, stock } = req.body; // desectructuracion
  const id = productos.length + 1;
  if (!nombre || precio === null || stock === null) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  const nuevoProducto = {
    id,
    nombre,
    precio,
    stock,
  };
  productos.push(nuevoProducto);
  res.status(201).json({ message: "Nuevo producto ingresado" });
});
