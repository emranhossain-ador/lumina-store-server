import express from 'express';
import cors from 'cors';
import { CategoryController } from './modules/category/category.controller.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get('/category', CategoryController.getAllCategories);
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Express TypeScript API is running',
    });
});
export default app;
//# sourceMappingURL=app.js.map