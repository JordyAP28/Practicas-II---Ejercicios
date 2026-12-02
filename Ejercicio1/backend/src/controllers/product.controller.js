
import Product from "../models/product.js";

// GET: Obtener todos los productos
export const obtenerProductos = async (req, res) => {

    const productos = await Product.find()
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        data: productos
    });
};


// GET: Obtener producto por ID
export const obtenerProducto = async (req, res) => {

    const producto = await Product.findById(req.params.id);

    if (!producto) {
        return res.status(404).json({
            success: false,
            message: "Producto no encontrado"
        });
    }

    res.status(200).json({
        success: true,
        data: producto
    });
};


// POST: Crear producto
export const crearProducto = async (req, res) => {

    const nuevoProducto = await Product.create(req.body);

    res.status(201).json({
        success: true,
        message: "Producto creado correctamente",
        data: nuevoProducto
    });
};


// PUT: Actualizar producto
export const actualizarProducto = async (req, res) => {

    const producto = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!producto) {
        return res.status(404).json({
            success: false,
            message: "Producto no encontrado"
        });
    }

    res.status(200).json({
        success: true,
        message: "Producto actualizado correctamente",
        data: producto
    });
};


// DELETE: Eliminar producto
export const eliminarProducto = async (req, res) => {

    const producto = await Product.findByIdAndDelete(
        req.params.id
    );

    if (!producto) {
        return res.status(404).json({
            success: false,
            message: "Producto no encontrado"
        });
    }

    res.status(200).json({
        success: true,
        message: "Producto eliminado correctamente"
    });
};
