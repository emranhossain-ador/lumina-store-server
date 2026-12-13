import { NextFunction, Request, Response } from "express"
import { CategoryService } from "./category.service.js"

const getAllCategories = (req: Request, res: Response, next: NextFunction) => {

    try {
        res.json({
            status: "success",
            data: CategoryService.getAllCategories()
        })
    } catch (error) {
        next(error);
    }
}

export const CategoryController = {
    getAllCategories
}