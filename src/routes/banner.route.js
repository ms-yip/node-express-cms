import { Router } from 'express';
import { getPcBanners, getWebappBanners } from '../controllers/banner.controller.js';
const router = Router();

router.get('/pc', getPcBanners);
router.get('/weapp', getWebappBanners);


export default router;
