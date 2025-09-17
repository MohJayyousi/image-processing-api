
import { resizeImage } from '../src/utils/imageProcessing';
import path from 'path';
import fs from 'fs';

describe('Test image processing utility', () => {
  const thumbDir = path.resolve(__dirname, '../images/thumb');

  // Clean up any generated files after tests
  afterAll(() => {
    const testFile = path.join(thumbDir, 'fjord_250x250.jpg');
    if (fs.existsSync(testFile)) {
      fs.unlinkSync(testFile);
    }
  });

  it('should resize an image and return the output path', async () => {
    const outputPath = await resizeImage('fjord', 250, 250);
    expect(fs.existsSync(outputPath)).toBe(true);
  });

  it('should return the cached path for a pre-resized image', async () => {
    // First call to resize
    const firstPath = await resizeImage('fjord', 300, 300);

    // Second call to resize the same image
    const cachedPath = await resizeImage('fjord', 300, 300);

    expect(firstPath).toEqual(cachedPath);

    // Clean up the generated file
    if (fs.existsSync(cachedPath)) {
      fs.unlinkSync(cachedPath);
    }
  });

  it('should throw an error for a non-existent image', async () => {
    try {
      await resizeImage('nonexistent', 200, 200);
      // This should not be reached
      fail('Expected resizeImage to throw an error');
    } catch (err: any) {
      expect(err.message).toBe('Image does not exist');
    }
  });
});
