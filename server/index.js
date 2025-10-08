const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('personas.db');

// Middleware
app.use(cors());
app.use(express.json());

// Crear tabla si no existe
db.exec(`
  CREATE TABLE IF NOT EXISTS personas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dni TEXT UNIQUE NOT NULL,
    nombres TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    fecha_nacimiento TEXT NOT NULL,
    genero TEXT NOT NULL,
    ciudad TEXT NOT NULL
  )
`);

// Endpoints CRUD

// Listar todas las personas
app.get('/api/personas', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM personas');
    const personas = stmt.all();
    res.json(personas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener persona por ID
app.get('/api/personas/:id', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM personas WHERE id = ?');
    const persona = stmt.get(req.params.id);
    if (persona) {
      res.json(persona);
    } else {
      res.status(404).json({ error: 'Persona no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verificar si DNI ya existe
app.get('/api/check-dni/:dni', (req, res) => {
  try {
    const stmt = db.prepare('SELECT id FROM personas WHERE dni = ?');
    const persona = stmt.get(req.params.dni);
    res.json({ exists: !!persona });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear nueva persona
app.post('/api/personas', (req, res) => {
  try {
    const { dni, nombres, apellidos, fecha_nacimiento, genero, ciudad } = req.body;

    // Validaciones
    if (!dni || !nombres || !apellidos || !fecha_nacimiento || !genero || !ciudad) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const stmt = db.prepare(`
      INSERT INTO personas (dni, nombres, apellidos, fecha_nacimiento, genero, ciudad)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(dni, nombres, apellidos, fecha_nacimiento, genero, ciudad);
    res.status(201).json({ id: result.lastInsertRowid, message: 'Persona creada exitosamente' });
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      res.status(400).json({ error: 'El DNI ya está registrado' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Actualizar persona
app.put('/api/personas/:id', (req, res) => {
  try {
    const { dni, nombres, apellidos, fecha_nacimiento, genero, ciudad } = req.body;

    if (!dni || !nombres || !apellidos || !fecha_nacimiento || !genero || !ciudad) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const stmt = db.prepare(`
      UPDATE personas
      SET dni = ?, nombres = ?, apellidos = ?, fecha_nacimiento = ?, genero = ?, ciudad = ?
      WHERE id = ?
    `);

    const result = stmt.run(dni, nombres, apellidos, fecha_nacimiento, genero, ciudad, req.params.id);

    if (result.changes === 0) {
      res.status(404).json({ error: 'Persona no encontrada' });
    } else {
      res.json({ message: 'Persona actualizada exitosamente' });
    }
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      res.status(400).json({ error: 'El DNI ya está registrado por otra persona' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Eliminar persona
app.delete('/api/personas/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM personas WHERE id = ?');
    const result = stmt.run(req.params.id);

    if (result.changes === 0) {
      res.status(404).json({ error: 'Persona no encontrada' });
    } else {
      res.json({ message: 'Persona eliminada exitosamente' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});