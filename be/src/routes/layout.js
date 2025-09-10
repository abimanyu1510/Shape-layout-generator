import { Router } from 'express';
import  Auth  from '../middleware/auth.js';
import LayoutController from '../controllers/layoutController.js';

const router = Router();

router.get('/', Auth.Authentication, LayoutController.getLayout);
router.post('/', Auth.Authentication, LayoutController.saveLayout);

export default router;
