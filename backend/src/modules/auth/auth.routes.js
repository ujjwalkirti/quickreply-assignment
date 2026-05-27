const express = require('express');
const controller = require('./auth.controller');
const asyncHandler = require('../../utils/asyncHandler');
const requireAuth = require('../../middlewares/requireAuth');

const router = express.Router();

router.post('/signup', asyncHandler(controller.signup));
router.post('/login', asyncHandler(controller.login));
router.get('/me', requireAuth, asyncHandler(controller.me));

module.exports = router;
