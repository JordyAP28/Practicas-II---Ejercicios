import express from "express";
import jwt from "jsonwebtoken";
import { timingSafeEqual } from "node:crypto";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/login", (req, res) => {
    const { AUTH_USER, AUTH_PASSWORD, JWT_SECRET } = process.env;
    if (!AUTH_USER || !AUTH_PASSWORD || !JWT_SECRET) {
        return res.status(503).json({ message: "Autenticación sin configurar" });
    }

    const { usuario, password } = req.body || {};
    const recibida = Buffer.from(typeof password === "string" ? password : "");
    const esperada = Buffer.from(AUTH_PASSWORD);
    if (
        usuario !== AUTH_USER ||
        recibida.length !== esperada.length ||
        !timingSafeEqual(recibida, esperada)
    ) {
        return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    const token = jwt.sign({ sub: usuario }, JWT_SECRET, {
        algorithm: "HS256",
        expiresIn: "1h"
    });

    res.json({ token });
});

router.get("/perfil", verificarToken, (req, res) => {
    res.json({ usuario: req.usuario });
});

export default router;
