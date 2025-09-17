
# Image Processing API

This project is an API that resizes images on the fly and caches the results for future requests. It is built with Node.js, Express, and TypeScript, and uses Sharp for image processing.

## Project Overview

This API serves two main purposes:

1.  **Placeholder API**: Quickly prototype front-end designs by using dynamically-resized images.
2.  **Image Library**: Serve optimized and resized images to reduce page load times.

## How to Install and Run

1.  **Install dependencies**:

    ```bash
    npm install
    ```

2.  **Build the project**:

    ```bash
    npm run build
    ```

3.  **Start the server**:

    ```bash
    npm start
    ```

## How to Test

To run the tests, use the following command:

```bash
npm test
```

## API Endpoint

The main API endpoint for resizing images is:

```
http://localhost:3000/api/images/resize
```

### Parameters

-   `filename`: The name of the image file (without the extension).
-   `width`: The desired width of the image in pixels.
-   `height`: The desired height of the image in pixels.

### Example

To resize the `fjord.jpg` image to 200x200 pixels, use the following URL:

```
http://localhost:3000/api/images/resize?filename=fjord&width=200&height=200
```
