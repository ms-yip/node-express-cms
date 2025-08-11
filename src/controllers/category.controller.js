import wrapController from "./index.js";
import { getAllCategory, getCategorySum, getArticlesCount, getAdminCategoryPage, updateAdminCategory } from "../services/category.service.js";

export const getCategory = wrapController(async (req, res) => {
  return await getAllCategory(req.query.getCount);
});

export const getCategoryArticlesCount = wrapController(async (req, res) => {  
    return await getArticlesCount();
})

export const getCategoryCount = wrapController(async (req, res) => {  
    return await getCategorySum();
})


export const getCategoryPage = wrapController(async (req, res) => {
    return await getAdminCategoryPage(req.query);
})

export const updateCategory = wrapController(async (req, res) => {
    return await updateAdminCategory(req.body);
})
