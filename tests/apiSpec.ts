import supertest from 'supertest';
import app from '../src/index';

const request = supertest(app);

describe('GET /api/images/resize', () => {
  it('should return 400 if parameters are missing', async () => {
    const response = await request.get('/api/images/resize');
    expect(response.status).toBe(400);
  });

  it('should return 400 if width or height are invalid', async () => {
    const response = await request.get('/api/images/resize?filename=test&width=-100&height=abc');
    expect(response.status).toBe(400);
  });

  it('should return 404 if image does not exist', async () => {
    const response = await request.get(
      '/api/images/resize?filename=nonexistent&width=200&height=200'
    );
    expect(response.status).toBe(404);
  });

  it('should return 200 for a valid request', async () => {
    const response = await request.get('/api/images/resize?filename=test&width=200&height=200');
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/image/);
  });
});
