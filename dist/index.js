"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const api_1 = __importDefault(require("./routes/api"));
const app = (0, express_1.default)();
const port = 3000;
// Middleware to parse JSON (optional, good practice)
app.use(express_1.default.json());
// API routes
app.use('/api/images', api_1.default);
// Root route
app.get('/', (req, res) => {
    res.send('Image Processing API is running!');
});
// Start server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
