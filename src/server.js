import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { app } from './app.js';

dotenv.config({
  path: './.env',
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.on('error', (error) => {
      console.error('Express App Error: ', error);
      throw error;
    });

    app.listen(PORT, () => {
      console.log(`Server is running at port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MONGO DB connection failed !!! ', err);
  });
