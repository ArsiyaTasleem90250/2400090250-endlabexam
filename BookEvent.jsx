import React from 'react';

const BookEvent = ({ onBook }) => {
  return (
    <button
      onClick={onBook}
      style={{
        padding: '12px 25px',
        fontSize: '18px',
        cursor: 'pointer',
        borderRadius: '8px',
        border: '1px solid white',
        backgroundColor: 'transparent',
        color: 'white',
        transition: '0.3s',
      }}
    >
      Book Event
    </button>
  );
};

export default BookEvent;
