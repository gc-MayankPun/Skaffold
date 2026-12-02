const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const userRoutes = require('./routes/user');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'core',
    message: 'Core API is running'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', service: 'core' });
});


app.use('/api/users', userRoutes);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Core API running on port ${PORT}`);
});
