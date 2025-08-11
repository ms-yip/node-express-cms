import wrapController from "./index.js";
import {
  getTopRead,
  getArticlePage,
  getAdminArticlePage,
  getNeighbors,
  updataReadCount,
  updatePrivate,
  updateArticleStatus,
  DeleteArticleById,
  getDetailById,
  getArticlePageGroupByCategory,
  getArticlePageGroupByTag,
  // createArticle,
  // updateArticle,
  publishArticle,
  updateArticle
} from "../services/article.service.js";

export const getTopReadArticles = wrapController(async (req, res) => {
  const params = req.query;
  return await getTopRead(params);
});

export const getArticlesPage = wrapController(async (req, res) => {
  const params = req.query;
  return await getArticlePage(params);
});

export const getAdminArticlesPage = wrapController(async (req, res) => {
  const params = req.query;
  return await getAdminArticlePage(params);
});

export const getNeighborsById = wrapController(async (req, res) => {
  const params = req.params;
  return await getNeighbors(params);
});

export const increaseReadCount = wrapController(async (req, res) => {
  const params = req.body;
  return await updataReadCount(params);
});

export const changePrivate = wrapController(async (req, res) => {
  const params = req.body;
  return await updatePrivate(params);
});

export const changeArticleStatus = wrapController(async (req, res) => {
  const params = req.body;
  return await updateArticleStatus(params);
});

export const deleteArticleById = wrapController(async (req, res) => {
  const params = req.body;
  return await DeleteArticleById(params);
});

export const getArticleDetailById = wrapController(async (req, res) => {
  const params = req.params;
  const data = await getDetailById(params);
  if (data.private) {
    // 如果是私密的，先判断有没有token
    if (!req.cookies.token) {
      throw new Error(errcode.AUTH.FORBIDDEN);
    }
  }
  return data;
});

export const getArticlesPageGroupByCategory = wrapController(
  async (req, res) => {
    const params = req.query;
    return await getArticlePageGroupByCategory(params);
  }
);

export const getArticlesPageGroupByTag = wrapController(async (req, res) => {
  const params = req.query;
  return await getArticlePageGroupByTag(params);
});

export const addArticle = wrapController(async (req, res) => {
  const params = req.body;
  return await publishArticle(params);
});

export const editArticle = wrapController(async (req, res) => {
  const params = req.body;
  return await updateArticle(params);
});
