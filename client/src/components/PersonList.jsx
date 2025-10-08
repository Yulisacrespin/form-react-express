import { useState, useEffect } from 'react';
import { getPersonas, deletePersona } from '../api';

const PersonList = ({ onEdit, refreshTrigger }) => {
  const [personas, setPersonas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPersonas();
  }, [refreshTrigger]);

  const loadPersonas = async () => {
    try {
      setLoading(true);
      const response = await getPersonas();
      setPersonas(response.data);
    } catch (error) {
      console.error('Error al cargar personas:', error);
      alert('Error al cargar la lista de personas');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, dni) => {
    if (window.confirm(`¿Está seguro de eliminar a la persona con DNI ${dni}?`)) {
      try {
        await deletePersona(id);
        alert('Persona eliminada exitosamente');
        loadPersonas();
      } catch (error) {
        console.error('Error al eliminar persona:', error);
        alert('Error al eliminar la persona');
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3>Lista de Personas Registradas</h3>
      </div>
      <div className="card-body">
        {personas.length === 0 ? (
          <p className="text-muted">No hay personas registradas</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>DNI</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Fecha Nacimiento</th>
                  <th>Género</th>
                  <th>Ciudad</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {personas.map((persona) => (
                  <tr key={persona.id}>
                    <td>{persona.dni}</td>
                    <td>{persona.nombres}</td>
                    <td>{persona.apellidos}</td>
                    <td>{persona.fecha_nacimiento}</td>
                    <td>{persona.genero}</td>
                    <td>{persona.ciudad}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => onEdit(persona)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(persona.id, persona.dni)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonList;