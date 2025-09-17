"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const imageProcessing_1 = require("../utils/imageProcessing");
const router = express_1.default.Router();
// Test endpoint
router.get('/', (req, res) => {
    res.send('Image API endpoint works!');
});
// Image resizing endpoint
router.get('/resize', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { filename, width, height } = req.query;
    // 1. Check missing parameters
    if (!filename || !width || !height) {
        return res.status(400).send('Missing required parameters: filename, width, height');
    }
    const widthNum = parseInt(width);
    const heightNum = parseInt(height);
    // 2. Validate numbers
    if (isNaN(widthNum) || isNaN(heightNum) || widthNum <= 0 || heightNum <= 0) {
        return res.status(400).send('Width and height must be positive numbers');
    }
    try {
        // 3. Resize the image (will handle caching internally)
        const resizedPath = yield (0, imageProcessing_1.resizeImage)(filename, widthNum, heightNum);
        // 4. Send the file
        res.sendFile(resizedPath);
    }
    catch (err) {
        // 5. Handle missing image
        if (err.message === 'Image does not exist') {
            return res.status(404).send('Image not found');
        }
        // 6. Handle other errors
        res.status(500).send('Error processing image');
    }
}));
exports.default = router;
