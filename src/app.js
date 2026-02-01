const express = require('express');

const app = express();
app.use(express.json());

app.use('/interactions', require('./routes/interactions'));
app.use('/messages', require('./routes/messages'));

app.get('/', (_, res) => res.send('WhatsApp Manager API Running'));

module.exports = app;
