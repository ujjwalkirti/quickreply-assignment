const express = require('express');
const controller = require('./paper.controller');
const asyncHandler = require('../../utils/asyncHandler');
const requireAuth = require('../../middlewares/requireAuth');

const router = express.Router();

router.use(requireAuth);

router.get('/analytics', asyncHandler(controller.analytics));
router.get('/', asyncHandler(controller.list));
router.post('/', asyncHandler(controller.create));
router.patch('/:id', asyncHandler(controller.update));
router.delete('/:id', asyncHandler(controller.remove));

module.exports = router;
