import React from 'react';

const Verify = ({ booked }) => {
  console.log('Verify rendered'); // To check re-renders

  return (
    <div
      style={{
        textAlign: 'center',
        marginTop: '40px',
        fontSize: '22px',
        fontWeight: 'bold',
        color: 'lightgreen',
        backgroundColor: 'black',  // <-- black background
        padding: '15px 30px',
        borderRadius: '8px',
        display: booked ? 'inline-block' : 'none', // hide if not booked
      }}
    >
      {booked ? 'Event Booked!' : ''}
    </div>
  );
};

export default Verify;
