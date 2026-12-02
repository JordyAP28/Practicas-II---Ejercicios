
import "dotenv/config";
import express from "express";
import cors from "cors";

import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN
}));

app.use(express.json());

// Ruta de prueba
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API funcionando correctamente"
    });
});

// Rutas de productos
app.use("/api/productos", productRoutes);
app.use("/api/auth", authRoutes);

// Ruta no encontrada
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Ruta no encontrada"
    });
});

// Middleware de errores
app.use((error, req, res, next) => {
    console.error(error);

    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "El registro ya existe"
        });
    }

    res.status(500).json({
        success: false,
        message: "Error interno del servidor"
    });
});

export default app;
