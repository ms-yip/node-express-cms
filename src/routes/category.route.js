import { Router } from 'express';
import { getCategory, getCategoryCount, getCategoryArticlesCount,getCategoryPage,updateCategory } from '../controllers/category.controller.js';
const router = Router();

router.get('/', getCategory);
router.get('/count', getCategoryCount);
router.get('/articles/count', getCategoryArticlesCount);
router.get('/admin/page', getCategoryPage);
router.get('/admin/page', getCategoryPage);
router.put('/', updateCategory);
export default router;
