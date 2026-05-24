const path = require('path');
const fs = require('fs');

const dataPath = path.join(__dirname, 'dummyData.json');
const raw = fs.readFileSync(dataPath, 'utf8');
const dummy = JSON.parse(raw);

let nextInsertId = 1000;

function matchesWhereClause(sql, field, value) {
  const re = new RegExp(field + "\\s*=\\s*'([^']*)'", 'i');
  const m = sql.match(re);
  if (!m) return false;
  return m[1] === value;
}

module.exports = {
  query: (sql, callback) => {
    const s = sql.trim().toUpperCase();
    // Simulate INSERT
    if (s.startsWith('INSERT')) {
      const res = { insertId: nextInsertId++ };
      return callback(null, res);
    }

    // Simulate SELECTs: return HEROE joined with PODERES and PELICULAS when appropriate
    if (s.startsWith('SELECT')) {
      // Basic 'filtros' handling: try to extract editorial, poder, sexo
      const editorialMatch = sql.match(/editorial\s*=\s*'([^']*)'/i);
      const poderMatch = sql.match(/poder\s*=\s*'([^']*)'/i);
      const sexoMatch = sql.match(/sexo\s*=\s*(\d+)/i);

      let heroes = dummy.HEROE.map(h => Object.assign({}, h));

      if (editorialMatch) {
        heroes = heroes.filter(h => h.editorial === editorialMatch[1]);
      }
      if (sexoMatch) {
        heroes = heroes.filter(h => Number(h.sexo) === Number(sexoMatch[1]));
      }
      // attach poderes
      heroes = heroes.map(h => {
        const poderes = dummy.PODERES.filter(p => p.heroeid === h.id).map(p => p.poder);
        const peliculas = dummy.PELICULAS.filter(p => p.heroeid === h.id).map(p => p.pelicula);
        return Object.assign({}, h, { poder: poderes.join(', '), peliculas: peliculas.join(', ') });
      });

      if (poderMatch) {
        heroes = heroes.filter(h => h.poder && h.poder.includes(poderMatch[1]));
      }

      return callback(null, heroes);
    }

    // Default: return empty array
    return callback(null, []);
  }
};
