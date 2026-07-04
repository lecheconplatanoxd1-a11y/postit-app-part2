import React from 'react';

function PostItCard({ nota, eliminarNota }) {
  return (
    <div className={`postit ${nota.importante ? 'importante' : ''}`}>
      <button className="eliminar" onClick={() => eliminarNota(nota.id)}>x</button>
      <h3>{nota.titulo}</h3>
      <p>{nota.descripcion}</p>
    </div>
  );
}

export default PostItCard;