import React from 'react';
import PostItCard from './PostItCard';

function PostItList({ notas, eliminarNota }) {
  return (
    <div className="postit-list">
      {notas.map((nota) => (
        <PostItCard key={nota.id} nota={nota} eliminarNota={eliminarNota} />
      ))}
    </div>
  );
}

export default PostItList;