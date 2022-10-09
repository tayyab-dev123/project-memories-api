import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import { postRoutes } from './routes/posts.js';
import { userRoutes } from './routes/user.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT;
const CONNECTION_URL = process.env.MONGOOSE_CONNECTION_URL;

app.use(bodyParser.json({ limit: "30mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "30mb", extended: true }));
app.use(cors());

app.use('/posts', postRoutes);
app.use('/user', userRoutes);

mongoose
  .connect(CONNECTION_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Listening on port http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error.message);
  });
