import React, { useState } from 'react';

function PostItForm({ agregarNota }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [importante, setImportante] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (descripcion.trim() === '') {
      setError('La descripción es obligatoria');
      return;
    }
    agregarNota({ titulo, descripcion, importante });
    setTitulo('');
    setDescripcion('');
    setImportante(false);
    setError('');
  };

  return (
    <div className="form-container">
      <input
        type="text"
        placeholder="Titulo"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <input
        type="text"
        placeholder="Descripcion"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={importante}
          onChange={(e) => setImportante(e.target.checked)}
        />
        Importante
      </label>
      <button onClick={handleSubmit}>AGREGAR</button>
      {error && <span className="error">{error}</span>}
    </div>
  );
}

export default PostItForm;