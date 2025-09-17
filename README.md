# Image Processing API

A Node.js + Express + TypeScript API to resize images on the fly with caching.

## Features

- Resize JPG images using query parameters: `filename`, `width`, `height`
- Caches resized images to speed up repeated requests
- Proper error handling:
  - 400: missing/invalid parameters
  - 404: image not found
  - 500: processing errors

## Installation

```bash
git clone <repo_url>
cd image-processing-api
npm install
