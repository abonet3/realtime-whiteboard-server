import express from 'express';
import cors from 'cors';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const activeStrokes = new Map();
const boardSegments = [];

app.get('/', (req, res) => {
  res.json({
    message: 'Shared Sketch Wall API running',
    status: 'ok',
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    usersOnline: io.engine.clientsCount,
    segmentsStored: boardSegments.length,
  });
});

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.emit('board:history', boardSegments);

  socket.on('draw:start', (payload = {}) => {
    const point = {
      x: Number(payload.x) || 0,
      y: Number(payload.y) || 0,
      color: String(payload.color || '#22d3ee'),
      size: Number(payload.size) || 4,
      username: String(payload.username || 'Invitado'),
    };

    activeStrokes.set(socket.id, point);

    socket.broadcast.emit('draw:start', {
      ...point,
      socketId: socket.id,
    });
  });

  socket.on('draw:move', (payload = {}) => {
    const previousPoint = activeStrokes.get(socket.id);
    const currentPoint = {
      x: Number(payload.x) || 0,
      y: Number(payload.y) || 0,
      color: String(payload.color || '#22d3ee'),
      size: Number(payload.size) || 4,
      username: String(payload.username || 'Invitado'),
    };

    if (previousPoint) {
      boardSegments.push({
        from: { x: previousPoint.x, y: previousPoint.y },
        to: { x: currentPoint.x, y: currentPoint.y },
        color: currentPoint.color,
        size: currentPoint.size,
      });
    } else {
      boardSegments.push({
        dot: { x: currentPoint.x, y: currentPoint.y },
        color: currentPoint.color,
        size: currentPoint.size,
      });
    }

    activeStrokes.set(socket.id, currentPoint);

    socket.broadcast.emit('draw:move', {
      ...currentPoint,
      socketId: socket.id,
    });
  });

  socket.on('draw:end', () => {
    activeStrokes.delete(socket.id);
    socket.broadcast.emit('draw:end', {
      socketId: socket.id,
    });
  });

  socket.on('clear', (payload = {}) => {
    activeStrokes.clear();
    boardSegments.length = 0;

    io.emit('clear', {
      username: String(payload.username || 'Un usuario'),
    });
  });

  socket.on('disconnect', () => {
    activeStrokes.delete(socket.id);
    socket.broadcast.emit('draw:end', {
      socketId: socket.id,
    });
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
