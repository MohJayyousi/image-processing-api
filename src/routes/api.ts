import express, { Request, Response } from 'express';
import { resizeImage } from '../utils/imageProcessing';

const router = express.Router();

// Test endpoint
router.get('/', (req: Request, res: Response) => {
  res.send('Image API endpoint works!');
});

// Image resizing endpoint
router.get('/resize', async (req: Request, res: Response) => {
  const { filename, width, height } = req.query;

  // 1. Check missing parameters
  if (!filename || !width || !height) {
    return res.status(400).send('Missing required parameters: filename, width, height');
  }

  const widthNum = parseInt(width as string);
  const heightNum = parseInt(height as string);

  // 2. Validate numbers
  if (isNaN(widthNum) || isNaN(heightNum) || widthNum <= 0 || heightNum <= 0) {
    return res.status(400).send('Width and height must be positive numbers');
  }

  try {
    // 3. Resize the image (will handle caching internally)
    const resizedPath = await resizeImage(filename as string, widthNum, heightNum);

    // 4. Send the file
    res.sendFile(resizedPath);
  } catch (err: any) {
    // 5. Handle missing image
    if (err.message === 'Image does not exist') {
      return res.status(404).send('Image not found');
    }
    // 6. Handle other errors
    res.status(500).send('Error processing image');
  }
});

export default router;
