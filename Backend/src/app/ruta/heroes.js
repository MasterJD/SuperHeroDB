const conn = require("../../config/serverdb");

module.exports = (app) => {
    app.post('/heroe', (req, res, next) => {
        let query = `INSERT INTO HEROE (nombre, historia, sexo, priaparicion, editorial) VALUES ('${req.body.nombre}', '${req.body.historia}', ${req.body.sexo}, '${req.body.priaparicion}', '${req.body.editorial}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el heroe" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });
    app.post('/poderes', (req, res, next) => {
        let query = `INSERT INTO PODERES (heroeid, poder) VALUES (${req.body.heroeid}, '${req.body.poder}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el poder" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });
    app.post('/peliculas', (req, res, next) => {
        let query = `INSERT INTO PELICULAS (heroeid, pelicula) VALUES (${req.body.heroeid}, '${req.body.pelicula}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el poder" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });

    app.post('/filtros', (req, resp, next) => {
        let query = `SELECT DISTINCT nombre, sexo, poder FROM HEROE, PODERES WHERE HEROE.editorial = '${req.body.editorial}' AND PODERES.poder = '${req.body.poder}' AND HEROE.sexo = ${req.body.sexo}`;
        conn.query(query, (error, formularios, cols) => {
            if (error) resp.status(500).json({ status: 0, message: "Error en coneccion a la tabla" });
            else resp.json({ status: 1, message: "Se obtuvo informacion satisfactoriamente", formularios })
        });
    });

    app.get('/infocompleta', (req, resp, next) => {
        let query = `SELECT nombre, editorial, historia, poder, sexo, priaparicion, peliculas FROM HEROE, PODERES, PELICULAS WHERE PODERES.heroeid = ${req.body.id} AND PELICULAS.heroeid = ${req.body.id}`;
        conn.query(query, (error, formularios, cols) => {
            if (error) resp.status(500).json({ status: 0, message: "Error en coneccion a la tabla" });
            else resp.json({ status: 1, message: "Se obtuvo informacion satisfactoriamente", formularios })
        });
    });
}