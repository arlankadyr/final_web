const express = require('express');
const router = express.Router();
const {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile,
  getMyProfile,
  updateMyProfile
} = require('../controllers/profileController');
const { protect, authorize } = require('../middleware/auth');

// Protected routes FIRST (specific routes before :id)
router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateMyProfile);

// Public routes (GET - Read access for everyone)
router.get('/', getProfiles);
router.get('/:id', getProfile);

// Admin only routes (RBAC - POST, PUT, DELETE)
router.post('/', protect, authorize('admin'), createProfile);
router.put('/:id', protect, authorize('admin'), updateProfile);
router.delete('/:id', protect, authorize('admin'), deleteProfile);

module.exports = router;
