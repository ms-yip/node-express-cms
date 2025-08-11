import { Router } from 'express';
import { getTags, getTagsArticlesCount, getTagsPage } from '../controllers/tag.controller.js';
const router = Router();

router.get('/', getTags);
router.get('/articles/count', getTagsArticlesCount);
router.get('/admin/page', getTagsPage);


export default router;
