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
  console.log('TV Dashboard terkoneksi...');
  socket.emit('updateQueue', orders);
});

app.post('/api/update-status', (req, res) => {
  const { id, newStatus } = req.body;
  
  orders = orders.map(order => 
    order.id === id ? { ...order, status: newStatus } : order
  );

  io.emit('updateQueue', orders);
  
  res.json({ success: true, message: 'Status berhasil diupdate!' });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Backend server jalan di http://localhost:${PORT}`);
});

app.post('/api/add-order', (req, res) => {
  const { name } = req.body;
  const newOrder = { id: Date.now().toString(), name, status: 'gudang' };
  orders.push(newOrder);
  io.emit('updateQueue', orders);
  res.json({ success: true });
});

app.post('/api/update-status', (req, res) => {
  const { id, newStatus } = req.body;
  
  if (newStatus === 'selesai') {
    orders = orders.filter(o => o.id !== id);
  } else {
    orders = orders.map(o => o.id === id ? { ...o, status: newStatus } : o);
  }

  io.emit('updateQueue', orders);
  res.json({ success: true });
});