import {registerUser, loginUser, getUserProfile, updateUserProfile} from '../controllers/userController.js';
import {generateImage} from '../controllers/imageController.js';

const express = require('express');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile/:id', getUserProfile);
router.put('/profile/:id', updateUserProfile);
router.post('/generate-image', generateImage);

export default router;
// http://localhost:5000/api/user/register