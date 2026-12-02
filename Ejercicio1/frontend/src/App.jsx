import React, { useEffect, useState } from "react";
import styles from "./App.module.css";

export default function App() {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controlador = new AbortController();

        async function cargarProductos() {
            try {
                const respuesta = await fetch("/api/productos", {
                    signal: controlador.signal
                });
                if (!respuesta.ok) {
                    throw new Error("Error al consultar la API");
                }

                const resultado = await respuesta.json();
                setProductos(resultado.data);
            } catch {
                if (!controlador.signal.aborted) {
                    setError("No se pudieron cargar los productos. Comprueba que el servidor esté iniciado.");
                }
            } finally {
                if (!controlador.signal.aborted) {
                    setCargando(false);
                }
            }
        }

        cargarProductos();
        return () => controlador.abort();
    }, []);

    const texto = busqueda.trim().toLowerCase();
    const productosFiltrados = productos.filter((producto) =>
        producto.nombre.toLowerCase().includes(texto)
    );

    return (
        <main className={styles.contenedor}>
            <h1>Productos</h1>
            <label htmlFor="busqueda">Buscar por nombre</label>
            <input
                id="busqueda"
                type="search"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
            />

            {cargando && <p role="status">Cargando productos…</p>}
            {error && <p role="alert">{error}</p>}
            {!cargando && !error && productosFiltrados.length === 0 && (
                <p role="status">No se encontraron productos.</p>
            )}

            <ul className={styles.lista}>
                {productosFiltrados.map((producto) => (
                    <li key={producto._id} className={styles.producto}>
                        <h2>{producto.nombre}</h2>
                        {producto.descripcion && <p>{producto.descripcion}</p>}
                        <p>Categoría: {producto.categoria}</p>
                        <p>Precio: ${producto.precio.toFixed(2)} · Stock: {producto.stock}</p>
                    </li>
                ))}
            </ul>
        </main>
    );
}
