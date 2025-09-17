
import supertest from 'supertest';
import express from 'express';
import path from 'path';
import fs from 'fs';
import apiRouter from '../src/routes/api';

const app = express();
app.use('/api/images', apiRouter);

const request = supertest(app);

describe('Test API endpoints', () => {
  const thumbDir = path.resolve(__dirname, '../images/thumb');

  // Clean up any generated files before and after tests
  afterAll(() => {
    const testFile = path.join(thumbDir, 'fjord_200x200.jpg');
    if (fs.existsSync(testFile)) {
      fs.unlinkSync(testFile);
    }
  });

  it('should return 200 for the /api/images/resize endpoint with valid parameters', async () => {
    const response = await request.get(
      '/api/images/resize?filename=fjord&width=200&height=200'
    );
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toBe('image/jpeg');
  });

  it('should return 400 if filename is missing', async () => {
    const response = await request.get('/api/images/resize?width=200&height=200');
    expect(response.status).toBe(400);
    expect(response.text).toBe(
      'Missing required parameters: filename, width, height'
    );
  });

  it('should return 400 if width is missing', async () => {
    const response = await request.get('/api/images/resize?filename=fjord&height=200');
    expect(response.status).toBe(400);
     expect(response.text).toBe(
      'Missing required parameters: filename, width, height'
    );
  });

  it('should return 400 if height is missing', async () => {
    const response = await request.get('/api/images/resize?filename=fjord&width=200');
    expect(response.status).toBe(400);
     expect(response.text).toBe(
      'Missing required parameters: filename, width, height'
    );
  });

  it('should return 400 for invalid width or height', async () => {
    const response = await request.get(
      '/api/images/resize?filename=fjord&width=-200&height=200'
    );
    expect(response.status).toBe(400);
    expect(response.text).toBe('Width and height must be positive numbers');
  });

  it('should return 404 for a non-existent image', async () => {
    const response = await request.get(
      '/api/images/resize?filename=nonexistent&width=200&height=200'
    );
    expect(response.status).toBe(404);
    expect(response.text).toBe('Image not found');
  });
});
