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


const singleCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { slug } = req.params;
        const result = await CategoryService.singleCategory(slug as string);

        res.json({
            status: "success",
            data: result
        });
    } catch (error) {
        next(error);
    }
}


const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const result = await CategoryService.updateCategory(id as string, req.body);

        res.json({
            status: "success",
            data: result
        });
    } catch (error) {
        next(error);
    }
}

const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const result = await CategoryService.deleteCategory(id as string);
        res.json({
            status: "success",
            data: result
        });
    } catch (error) {
        next(error);
    }
}

export const CategoryController = {
    getAllCategories,
    createCategory,
    singleCategory,
    updateCategory,
    deleteCategory
}

