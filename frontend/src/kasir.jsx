import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

function Kasir() {
  const [name, setName] = useState('');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    socket.on('updateQueue', (data) => setOrders(data));
    return () => socket.off('updateQueue');
  }, []);

  const addOrder = async () => {
    if (!name) return;
    await fetch('http://localhost:5000/api/add-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    setName('');
  };

  const updateStatus = async (id, nextStatus) => {
    await fetch('http://localhost:5000/api/update-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, newStatus: nextStatus })
    });
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>Control Panel Kasir</h1>
      
      {/* Input Section */}
      <div style={{ marginBottom: '30px', padding: '20px', background: '#f4f4f4' }}>
        <input 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Nama Customer..." 
          style={{ padding: '10px', width: '250px' }}
        />
        <button onClick={addOrder} style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer', background: '#005bc4', color: 'white', border: 'none' }}>
          Tambah Antrian
        </button>
      </div>

      {/* Table Section */}
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#eee' }}>
            <th>Nama</th>
            <th>Status Sekarang</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.name}</td>
              <td><strong>{order.status}</strong></td>
              <td>
                {order.status === 'gudang' && <button onClick={() => updateStatus(order.id, 'kemas')}>Proses Kemas</button>}
                {order.status === 'kemas' && <button onClick={() => updateStatus(order.id, 'siap')}>Siap Diambil</button>}
                {order.status === 'siap' && <button onClick={() => updateStatus(order.id, 'selesai')} style={{ background: 'red', color: 'white' }}>Selesai / Hapus</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Kasir;