import { Router } from "express";
const router = Router();

import {
  getTopReadArticles,
  getArticlesPage,
  getAdminArticlesPage,
  getNeighborsById,
  increaseReadCount,
  changePrivate,
  changeArticleStatus,
  deleteArticleById,
  getArticleDetailById,
  getArticlesPageGroupByCategory,
  getArticlesPageGroupByTag,
  addArticle,
  editArticle,
} from "../controllers/article.controller.js";


// 获取文章（GET）
router.get("/top-read", getTopReadArticles);          // GET /api/articles/top-read
router.get("/page", getArticlesPage);                    // GET /api/articles?page=1&limit=10
router.get("/admin/page", getAdminArticlesPage);          // GET /api/articles/admin?page=1&limit=10
router.get("/:id/neighbors", getNeighborsById);       // GET /api/articles/123/neighbors
router.get("/:id", getArticleDetailById);             // GET /api/articles/123
router.get("/group/category", getArticlesPageGroupByCategory); // GET /api/articles/group/category
router.get("/group/tag", getArticlesPageGroupByTag);  // GET /api/articles/group/tag

// 修改文章（PATCH/PUT）
router.patch("/:id/read", increaseReadCount);        // PATCH /api/articles/123/read
router.patch("/:id/private", changePrivate);         // PATCH /api/articles/123/private
router.patch("/:id/status", changeArticleStatus);    // PATCH /api/articles/123/status
router.put("/:id", editArticle);                     // PUT /api/articles/123

// 删除文章（DELETE）
router.delete("/:id", deleteArticleById);             // DELETE /api/articles/123

// 创建文章（POST）
router.post("/", addArticle); 


export default router;
