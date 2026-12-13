const getAllCategories = (req, res) => {
    const data = [
        { id: 1, title: "pizza" },
        { id: 2, title: "Burger" },
        { id: 2, title: "Burger" },
        { id: 2, title: "Burger" },
    ];
    res.json({
        status: "success",
        data
    });
};
export const CategoryController = {
    getAllCategories
};
//# sourceMappingURL=category.controller.js.map