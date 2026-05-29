const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const poemRoutes = require('./routes/poemRoutes');
const profileRoutes = require('./routes/profileRoutes');
const { errorHandler } = require('./middlewares/errorMiddleware');
const { notFound } = require('./middlewares/notFoundMiddleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ message: 'VerseVault API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/poems', poemRoutes);
app.use('/api/profile', profileRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;