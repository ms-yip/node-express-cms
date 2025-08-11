import { Router } from 'express';
import { 
    getArticleComment ,addComment,
    getMessApproved, getRepliesByComment, getMessTotal,
    getNotApproved, getPageCommentAdmin, getComSum,
    reviewCommit, getPageNotApproved, UpdateComment, DeleteComment
} from '../controllers/comment.controller.js';
const router = Router();

router.get('/:id', getArticleComment);
router.post('/', addComment);
router.get('/approved', getMessApproved);
router.get('/replies/:id', getRepliesByComment);
router.get('/total', getMessTotal);
router.get('/not-approved/:type', getNotApproved);
router.get('/page-admin', getPageCommentAdmin);
router.get('/people-count', getComSum);
router.post('/review', reviewCommit);
router.get('/page-not-approved', getPageNotApproved);
router.put('/', UpdateComment);
router.delete('/', DeleteComment);
export default router;
