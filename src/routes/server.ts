import express from 'express';
import { connectDb } from '../config/db';
import { router } from './StudentRoutes';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/',router);
connectDb().then(()=>{app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
})});
