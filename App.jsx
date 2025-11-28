import React, { useState, useCallback } from 'react';
import BookEvent from './components/BookEvent';

const App = () => {
  const [bookings, setBookings] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const handleBookEvent = useCallback(() => {
    setBookings(prev => prev + 1);
    setShowMessage(true);

    // Hide message after 2 seconds
    setTimeout(() => setShowMessage(false), 2000);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',  // horizontal centering
        alignItems: 'center',      // vertical centering
        height: '100vh',
        backgroundColor: '#1a1a1a',
        fontFamily: 'Arial, sans-serif',
        position: 'relative',      // for absolute positioning of the popup
        flexDirection: 'column',   // stack heading and button vertically
        gap: '20px',
        color: 'white'
      }}
    >
      <h1>Event Booking Portal</h1>
      <BookEvent onBook={handleBookEvent} />

      {showMessage && (
        <div
          style={{
            padding: '20px 40px',
            backgroundColor: '#d4edda',
            color: '#155724',
            border: '1px solid #c3e6cb',
            borderRadius: '8px',
            fontSize: '20px',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1000,
            textAlign: 'center'
          }}
        >
          Event Booked! (Total: {bookings})
        </div>
      )}
    </div>
  );
};

export default App;
