import { resizeImage } from '../src/utils/imageProcessing';
import fs from 'fs';
import path from 'path';

describe('Image Processing Utility', () => {
  const fullDir = path.resolve(__dirname, '../images/full');
  const thumbDir = path.resolve(__dirname, '../images/thumb');
  const filename = 'test'; // replace with an actual image in images/full

  it('should resize an image and create a new file', async () => {
    const width = 200;
    const height = 200;
    const outputPath = await resizeImage(filename, width, height);

    expect(fs.existsSync(outputPath)).toBeTrue();
  });

  it('should return the cached image if it already exists', async () => {
    const width = 200;
    const height = 200;
    const outputPath1 = await resizeImage(filename, width, height);
    const outputPath2 = await resizeImage(filename, width, height);

    expect(outputPath1).toBe(outputPath2);
  });

  it('should throw an error if the file does not exist', async () => {
    await expectAsync(resizeImage('nonexistent', 200, 200)).toBeRejectedWithError(
      'Image does not exist'
    );
  });
});
