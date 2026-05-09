import { loginSchema, registerSchema } from '@waams/shared';
import { Router } from 'express';
import * as authController from '../controllers/auth.js';
import { validate } from '../middlewares/auth.validate.js';

const router = Router();

//POST api/auth/register
router.post('/register', validate(registerSchema), authController.register)

//POST api/auth/login
router.post('/login', validate(loginSchema), authController.login)

export default router;