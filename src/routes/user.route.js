import { Router } from 'express';
import { getUsers, addUser, getCurrentUser  } from '../controllers/user.controller.js';
const router = Router();

router.get('/', getUsers);
router.post('/', addUser);
router.get('/currentUser', getCurrentUser);





export default router;