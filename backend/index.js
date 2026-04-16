const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

let orders = [
  { id: '101', name: 'Customer A', status: 'gudang' },
  { id: '102', name: 'Customer B', status: 'kemas' },
  { id: '103', name: 'Customer C', status: 'siap' }
];

io.on('connection', (socket) => {
  console.log('Client terkoneksi (TV/Kasir)...');
  socket.emit('updateQueue', orders);

  socket.on('disconnect', () => {
    console.log('Client terputus.');
  });
});

app.post('/api/add-order', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Nama harus diisi' });

  const newOrder = { 
    id: Date.now().toString(), 
    name, 
    status: 'gudang' 
  };
  
  orders.push(newOrder);
  io.emit('updateQueue', orders);
  res.json({ success: true, data: newOrder });
});

app.post('/api/update-status', (req, res) => {
  const { id, newStatus } = req.body;
  
  if (!id || !newStatus) {
    return res.status(400).json({ error: 'ID dan Status baru wajib ada' });
  }

  if (newStatus === 'selesai') {
    orders = orders.filter(o => o.id !== id);
  } else {
    orders = orders.map(o => o.id === id ? { ...o, status: newStatus } : o);
  }

  io.emit('updateQueue', orders);
  res.json({ success: true, message: `Status order ${id} berhasil diperbarui` });
});
