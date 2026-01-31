import express from 'express'
import { addUsers  } from '../controllers/user.controller.js';
const router = express.Router();


router.post('/users/customer', addUsers )

export default router;