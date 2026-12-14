import { NextFunction, Request, Response } from "express"
import { CategoryService } from "./category.service.js"

const getAllCategories = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const result = await CategoryService.getAllCategories();

        res.json({
            status: "success",
            data: result
        })
    } catch (error) {
        next(error);
    }
}


const createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const result = await CategoryService.createCategory(req.body);

        res.json({
            status: "success",
            data: result
        })
    } catch (error) {
        next(error);
    }
}

export const CategoryController = {
    getAllCategories,
    createCategory
}