import { Request, Response } from "express"

const getAllCategories = (req: Request, res: Response) => {
    const data = [
        { id: 1, title: "pizza" },
        { id: 2, title: "Burger" },
        { id: 2, title: "Burger" },
        { id: 2, title: "Burger" },
    ]
    res.json({
        status: "success",
        data
    })
}

export const CategoryController = {
    getAllCategories
}