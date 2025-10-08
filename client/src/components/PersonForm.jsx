import { useState, useEffect } from 'react';
import { createPersona, updatePersona, checkDNI } from '../api';

const PersonForm = ({ personToEdit, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    dni: '',
    nombres: '',
    apellidos: '',
    fecha_nacimiento: '',
    genero: '',
    ciudad: ''
  });

  const [errors, setErrors] = useState({});
  const [dniChecking, setDniChecking] = useState(false);

  useEffect(() => {
    if (personToEdit) {
      setFormData(personToEdit);
    }
  }, [personToEdit]);

  const validateDNI = (dni) => {
    const dniRegex = /^\d{8,10}$/;
    return dniRegex.test(dni);
  };

  const handleDNIBlur = async () => {
    if (formData.dni && !personToEdit) {
      setDniChecking(true);
      try {
        const response = await checkDNI(formData.dni);
        if (response.data.exists) {
          setErrors(prev => ({ ...prev, dni: 'Este DNI ya está registrado' }));
        } else {
          setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors.dni;
            return newErrors;
          });
        }
      } catch (error) {
        console.error('Error al verificar DNI:', error);
      }
      setDniChecking(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Limpiar error del campo al escribir
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.dni) {
      newErrors.dni = 'El DNI es obligatorio';
    } else if (!validateDNI(formData.dni)) {
      newErrors.dni = 'El DNI debe tener entre 8 y 10 dígitos';
    }

    if (!formData.nombres) newErrors.nombres = 'Los nombres son obligatorios';
    if (!formData.apellidos) newErrors.apellidos = 'Los apellidos son obligatorios';
    if (!formData.fecha_nacimiento) newErrors.fecha_nacimiento = 'La fecha de nacimiento es obligatoria';
    if (!formData.genero) newErrors.genero = 'El género es obligatorio';
    if (!formData.ciudad) newErrors.ciudad = 'La ciudad es obligatoria';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      if (personToEdit) {
        await updatePersona(personToEdit.id, formData);
        alert('Persona actualizada exitosamente');
      } else {
        await createPersona(formData);
        alert('Persona registrada exitosamente');
      }
      resetForm();
      onSuccess();
    } catch (error) {
      if (error.response?.data?.error) {
        alert(error.response.data.error);
      } else {
        alert('Error al procesar la solicitud');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      dni: '',
      nombres: '',
      apellidos: '',
      fecha_nacimiento: '',
      genero: '',
      ciudad: ''
    });
    setErrors({});
  };

  const handleCancelEdit = () => {
    resetForm();
    onCancel();
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{personToEdit ? 'Editar Persona' : 'Registrar Nueva Persona'}</h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">DNI *</label>
            <input
              type="text"
              className={`form-control ${errors.dni ? 'is-invalid' : ''}`}
              name="dni"
              value={formData.dni}
              onChange={handleChange}
              onBlur={handleDNIBlur}
              disabled={!!personToEdit}
            />
            {dniChecking && <small className="text-muted">Verificando DNI...</small>}
            {errors.dni && <div className="invalid-feedback">{errors.dni}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Nombres *</label>
            <input
              type="text"
              className={`form-control ${errors.nombres ? 'is-invalid' : ''}`}
              name="nombres"
              value={formData.nombres}
              onChange={handleChange}
            />
            {errors.nombres && <div className="invalid-feedback">{errors.nombres}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Apellidos *</label>
            <input
              type="text"
              className={`form-control ${errors.apellidos ? 'is-invalid' : ''}`}
              name="apellidos"
              value={formData.apellidos}
              onChange={handleChange}
            />
            {errors.apellidos && <div className="invalid-feedback">{errors.apellidos}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Fecha de Nacimiento *</label>
            <input
              type="date"
              className={`form-control ${errors.fecha_nacimiento ? 'is-invalid' : ''}`}
              name="fecha_nacimiento"
              value={formData.fecha_nacimiento}
              onChange={handleChange}
            />
            {errors.fecha_nacimiento && <div className="invalid-feedback">{errors.fecha_nacimiento}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Género *</label>
            <select
              className={`form-select ${errors.genero ? 'is-invalid' : ''}`}
              name="genero"
              value={formData.genero}
              onChange={handleChange}
            >
              <option value="">Seleccione...</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
            </select>
            {errors.genero && <div className="invalid-feedback">{errors.genero}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Ciudad *</label>
            <input
              type="text"
              className={`form-control ${errors.ciudad ? 'is-invalid' : ''}`}
              name="ciudad"
              value={formData.ciudad}
              onChange={handleChange}
            />
            {errors.ciudad && <div className="invalid-feedback">{errors.ciudad}</div>}
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {personToEdit ? 'Actualizar' : 'Registrar'}
            </button>
            {personToEdit && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default PersonForm;