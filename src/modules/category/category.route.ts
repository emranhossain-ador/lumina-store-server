import { CategoryController } from "./category.controller.js";
import express from 'express';
const router = express.Router()

router.get('/', CategoryController.getAllCategories);
router.post('/', CategoryController.createCategory);
router.get('/:slug', CategoryController.singleCategory);
router.put('/:id', CategoryController.updateCategory);
router.delete('/:id', CategoryController.deleteCategory);

export const CategoryRouters = router;
