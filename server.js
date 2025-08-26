const express = require('express');
const app     = express();
const port    = 3000;
const path    = require('path');
const http    = require('http');
const { Server } = require('socket.io');

const server  = http.createServer(app);

app.use(express.static(path.join(__dirname, 'public')));

const io = new Server(server ,{
    cors: {
        origin: "*",
    }
});

io.on('connection', (socket) => {
    console.log('a user connected',socket.id);

    socket.on('chat message', (msg) => {
        console.log('user disconnected',msg);

        io.emit('chat message', msg);
    });
    socket.on('disconnect', () => {
    console.log('user disconnected',socket.id);
 });
});



app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'templates/index.html'));
    console.log("Someone visit homepage");
});

app.get("/profile", (req, res) => {
    res.sendFile(path.join(__dirname, 'templates/profile.html'));
});

app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, 'templates/about.html'));
});
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});