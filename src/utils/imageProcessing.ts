import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const fullDir = path.resolve(__dirname, '../../images/full');
const thumbDir = path.resolve(__dirname, '../../images/thumb');

export const resizeImage = async (
  filename: string,
  width: number,
  height: number
): Promise<string> => {
  const inputPath = path.join(fullDir, `${filename}.jpg`);
  const outputPath = path.join(thumbDir, `${filename}_${width}x${height}.jpg`);

  // 1. Check if input file exists
  if (!fs.existsSync(inputPath)) {
    throw new Error('Image does not exist');
  }

  // 2. Ensure thumb directory exists
  if (!fs.existsSync(thumbDir)) {
    fs.mkdirSync(thumbDir, { recursive: true });
  }

  // 3. Return cached image if exists
  if (fs.existsSync(outputPath)) {
    return outputPath;
  }

  // 4. Resize using Sharp
  await sharp(inputPath).resize(width, height).toFile(outputPath);

  return outputPath;
};
