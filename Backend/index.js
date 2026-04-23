import express from 'express';
import { dbConnect } from './config/db.js';
import router from './route/userRoute.js';
import adminRoute from './route/adminRoute.js';
import fileUpload from 'express-fileupload';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(fileUpload());
app.use(cors());

const PORT = 9000;

// 🔥 WAIT for DB connection
const startServer = async () => {
  try {
    await dbConnect();   
    app.listen(PORT, () => {
      console.log("Server running...");
    });
  } catch (error) {
    console.log("Server failed to start", error);
  }
};

startServer();

app.use('/img', express.static('uploads'));
app.use('/api', router);
app.use('/api', adminRoute);