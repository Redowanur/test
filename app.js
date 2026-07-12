require('dotenv').config();
const express = require('express');
const { port } = require('./env');
const { auth } = require('./middlewares/auth');
const connectDB = require('./config/database');

const app = express();

app.use('/admin', auth);

app.get('/admin/get-all-data', (req, res) => {
  res.send('admin get all data');
})

app.use((req, res) => {
  res.status(404).send('Route not found');
});

app.use('/', (err, req, res, next) => {
  if (err) {
    res.status(501).send('some error');
  }
})

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, ()=>{
      console.log(`Backend started at port ${port}`);
    })
  } catch (error) {
    console.error(error);
  }
}

startServer()