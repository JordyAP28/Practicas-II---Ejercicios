import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(503).json({ message: "Autenticación sin configurar" });
    }

    const [tipo, token] = (req.get("Authorization") || "").split(" ");
    if (tipo !== "Bearer" || !token) {
        return res.status(401).json({ message: "Se requiere un token Bearer" });
    }

    try {
        req.usuario = jwt.verify(token, secret, { algorithms: ["HS256"] }).sub;
    } catch {
        return res.status(401).json({ message: "Token inválido o vencido" });
    }

    next();
};
