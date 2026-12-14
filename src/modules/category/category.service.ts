import AppError from "../../errors/AppError.js";
import { Category } from "./category.model.js"
import { ICategory } from "./CategoryIn.js"

const getAllCategories = async () => {
    const result = await Category.find();
    return result;
}

const createCategory = async (payload: ICategory) => {

    const existsCheck = await Category.findOne({
        $or: [
            { slug: payload.slug },
            { name: payload.name }
        ]
    });

    if (existsCheck) {
        throw new AppError(409, `This category already exists!`)
    }

    const result = await Category.create(payload);
    return result;
}

export const CategoryService = {
    getAllCategories,
    createCategory
}