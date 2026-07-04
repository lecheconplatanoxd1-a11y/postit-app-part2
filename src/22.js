import React, { useState, useEffect } from 'react';
import PostItForm from './components/PostItForm';
import PostItList from './components/PostItList';
import './App.css';

const CLAVE = 'postit-notas';

function App() {
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    try {
      const guardadas = localStorage.getItem(CLAVE);
      if (!guardadas || guardadas === 'undefined') return;
      const parsed = JSON.parse(guardadas);
      if (Array.isArray(parsed)) setNotas(parsed);
    } catch (error) {
      console.warn('Error cargando notas:', error);
    }
  }, []);

  useEffect(() => {
    if (notas.length === 0) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(notas));
    } catch (error) {
      console.warn('Error guardando notas:', error);
    }
  }, [notas]);

  const agregarNota = (nota) => {
    setNotas([...notas, { ...nota, id: Date.now() }]);
  };

  const eliminarNota = (id) => {
    setNotas(notas.filter(nota => nota.id !== id));
  };

  return (
    <div className="app">
      <h1>Post It Simulator!</h1>
      <PostItForm agregarNota={agregarNota} />
      <PostItList notas={notas} eliminarNota={eliminarNota} />
    </div>
  );
}

export default App;