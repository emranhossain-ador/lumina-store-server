import AppError from "../../errors/AppError.js";
import { Category } from "./category.model.js"
import { ICategory } from "./CategoryIn.js"


// Handle get all category 
const getAllCategories = async () => {
    const result = await Category.find();
    return result;
}

// Handle create category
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

// Handle get single category
const singleCategory = async (slug: string) => {
    const result = await Category.findOne({slug: slug});

    if (!result) {
        throw new AppError(404, `Category not found!`)
    }

    return result;
}


// Handle update category
const updateCategory = async (
    id: string,
    payload: Partial<ICategory>
) => {
    const existsCheck = await Category.findById(id);

    if (!existsCheck) {
        throw new AppError(404, "Category not found!");
    }

    if (payload.slug) {
        const slugCheck = await Category.findOne({
            slug: payload.slug,
            _id: { $ne: id }
        });

        if (slugCheck) {
            throw new AppError(
                409,
                "A category with this slug already exists!"
            );
        }
    }

    const result = await Category.findByIdAndUpdate(
        id,
        payload,
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    return result;
};


// Handle delete category
const deleteCategory = async (id: string) => {
    const existsCheck = await Category.findById(id);

    if (!existsCheck) {
        throw new AppError(404, "Category not found!");
    }

    const result = await Category.findByIdAndDelete(id);
    return result;
};

export const CategoryService = {
    getAllCategories,
    createCategory,
    singleCategory,
    updateCategory,
    deleteCategory
}