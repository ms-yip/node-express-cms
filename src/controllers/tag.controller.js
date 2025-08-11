import wrapController from "./index.js";
import { getAllTags, getArticlesCount, getAdminTags } from "../services/tag.service.js";

export const getTags = wrapController(async (req, res) => {
  return await getAllTags(req.query.getCount);
});

export const getTagsArticlesCount = wrapController(async (req, res) => {  
    return await getArticlesCount();
})


export const getTagsPage = wrapController(async (req, res) => {
    return await getAdminTags(req.query);
})
