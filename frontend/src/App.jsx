import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Koneksi ke backend port 5000
const socket = io('http://localhost:5000');

function App() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Dengerin update data secara real-time
    socket.on('updateQueue', (data) => {
      setOrders(data);
    });

    return () => socket.off('updateQueue');
  }, []);

  // Filter data berdasarkan status
  const getByStatus = (status) => orders.filter(o => o.status === status);

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      width: '100vw', 
      margin: 0, 
      padding: 0,
      overflow: 'hidden', 
      fontFamily: 'Arial, sans-serif',
      boxSizing: 'border-box'
    }}>
      
      {/* Kolom 1: Biru */}
      <div style={{ flex: 1, backgroundColor: '#005bc4', padding: '40px 20px', color: 'white', borderRight: '2px solid rgba(255,255,255,0.1)' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '300', marginBottom: '20px', textTransform: 'lowercase' }}>pengecekan barang</h2>
        <div style={{ borderTop: '2px dashed rgba(255,255,255,0.3)', paddingTop: '20px' }}>
          {getByStatus('gudang').map(order => (
            <div key={order.id} style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '15px' }}>
              {order.name}
            </div>
          ))}
        </div>
      </div>

      {/* Kolom 2: Merah */}
      <div style={{ flex: 1, backgroundColor: '#e60045', padding: '40px 20px', color: 'white', borderRight: '2px solid rgba(255,255,255,0.1)' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '300', marginBottom: '20px', textTransform: 'lowercase' }}>barang sedang di kemas</h2>
        <div style={{ borderTop: '2px dashed rgba(255,255,255,0.3)', paddingTop: '20px' }}>
          {getByStatus('kemas').map(order => (
            <div key={order.id} style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '15px' }}>
              {order.name}
            </div>
          ))}
        </div>
      </div>

      {/* Kolom 3: Kuning */}
      <div style={{ flex: 1, backgroundColor: '#f2d800', padding: '40px 20px', color: 'white' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '300', marginBottom: '20px', textTransform: 'lowercase' }}>barang siap di ambil</h2>
        <div style={{ borderTop: '2px dashed rgba(0,0,0,0.1)', paddingTop: '20px' }}>
          {getByStatus('siap').map(order => (
            <div key={order.id} style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '15px' }}>
              {order.name}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;