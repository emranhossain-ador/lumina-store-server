import { CategoryController } from "./category.controller.js";
import express from 'express';
const router = express.Router()

router.get('/', CategoryController.getAllCategories);


export const CategoryRouters = router;