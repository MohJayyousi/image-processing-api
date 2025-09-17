import express, { Request, Response } from 'express';
import apiRouter from './routes/api';

const app = express();
const port = 3000;

// Middleware to parse JSON (optional, good practice)
app.use(express.json());

// API routes
app.use('/api/images', apiRouter);

// Root route
app.get('/', (req: Request, res: Response) => {
  res.send('Image Processing API is running!');
});

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
