const conn = require("../../config/serverdb");

module.exports = (app) => {
    app.post('/login', (req, res, next) => {
        let query = `SELECT username FROM USUARIOS WHERE email = '${req.body.email}' AND password = '${req.body.password}'`;
        conn.query(query, (error, resultado) => {
            if (error) res.status(500).json({ status: 0, message: "Error al intentar obtener datos" });
            else if (resultado.length > 0) {
                res.json({ status: 1, message: "Usuario y password correctos" });
            } else {
                res.json({ status: 0, message: "No coincide usuario y password" });
            }
        });
    });

    app.post('/registro', (req, res, next) => {
        let query = `INSERT INTO USUARIOS (username, email, password) VALUES ('${req.body.username}', '${req.body.email}', '${req.body.password}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el usuario" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });

    app.post('/heroe', (req, res, next) => {
        let query = `INSERT INTO HEROE (nombre, historia, sexo, priaparicion, editorial, poder, pelicula) VALUES ('${req.body.nombre}', '${req.body.historia}', ${req.body.sexo}, '${req.body.priaparicion}', '${req.body.editorial}', '${req.body.poder}', '${req.body.pelicula}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el heroe" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });

    app.post('/poderes', (req, res, next) => {
        let query = `INSERT INTO PODERES (heroeid, poder) VALUES (${4}, '${req.body.poder}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el poder" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });
    app.post('/peliculas', (req, res, next) => {
        let query = `INSERT INTO PELICULAS (heroeid, pelicula) VALUES (${4}, '${req.body.pelicula}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "No se pudo insertar el poder" });
            else res.json({ status: 1, message: `Se inserto usuario satisfactoriamente con id ${filas.insertId}` });
        });
    });

    app.post('/filtros', (req, resp, next) => {
        let query = `SELECT nombre, sexo, poder FROM HEROE WHERE editorial = '${req.body.editorial}' AND poder = '${req.body.poder}' AND sexo = ${req.body.sexo}`;
        conn.query(query, (error, formularios, cols) => {
            if (error) resp.status(500).json({ status: 0, message: "Error en coneccion a la tabla" });
            else resp.json({ status: 1, message: "Se obtuvo informacion satisfactoriamente", formularios })
        });
    });

    app.get('/infocompleta', (req, res, next) => {
        let query = `SELECT nombre, historia, sexo, priaparicion, editorial, poder, pelicula FROM HEROE`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({ status: 0, message: "Error al obtener informacion" });
            else res.json({ status: 1, message: "Se obtuvo informacion satisfactoriamente", filas });
        });
    });

}