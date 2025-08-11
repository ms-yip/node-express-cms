import { Router } from 'express';
import { 
    addReply, getUnComitApprove, getUnReplyApprove, getPageUnApprove , reviewReply   
  } from '../controllers/reply.controller.js';
const router = Router();

router.post('/', addReply);
router.get('/un-commit-approve', getUnComitApprove);
router.get('/un-reply-approve', getUnReplyApprove);
router.get('/page-un-approve', getPageUnApprove);
router.post('/review', reviewReply);


export default router;
