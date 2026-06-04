require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const queryRoutes = require('./routes/query');
const reportRoutes = require('./routes/report');
const authRoutes = require('./routes/auth'); // 需额外实现登录

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/query', queryRoutes);
app.use('/api/report', reportRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});