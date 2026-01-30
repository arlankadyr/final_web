const express = require('express');
const router = express.Router();
const {
  getMatches,
  getMatch,
  createMatch,
  updateMatch,
  deleteMatch,
  getMyMatches,
  sendMatchRequest,
  respondToMatch
} = require('../controllers/matchController');
const { protect, authorize } = require('../middleware/auth');

// Protected routes FIRST (specific routes before :id)
router.get('/me', protect, getMyMatches);
router.post('/request/:profileId', protect, sendMatchRequest);
router.put('/respond/:matchId', protect, respondToMatch);

// Public routes (GET - Read access for everyone)
router.get('/', getMatches);
router.get('/:id', getMatch);

// Admin only routes (RBAC - POST, PUT, DELETE)
router.post('/', protect, authorize('admin'), createMatch);
router.put('/:id', protect, authorize('admin'), updateMatch);
router.delete('/:id', protect, authorize('admin'), deleteMatch);

module.exports = router;
