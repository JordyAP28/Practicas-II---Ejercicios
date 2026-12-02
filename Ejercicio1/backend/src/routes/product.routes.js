
import express from "express";

import {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../controllers/product.controller.js";

const router = express.Router();

// Consultar todos
router.get("/", obtenerProductos);

// Consultar por ID
router.get("/:id", obtenerProducto);

// Crear
router.post("/", crearProducto);

// Actualizar
router.put("/:id", actualizarProducto);

// Eliminar
router.delete("/:id", eliminarProducto);

export default router;
