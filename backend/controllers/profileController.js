const Profile = require('../models/Profile');

// @desc    Get all profiles
// @route   GET /api/profiles
// @access  Public
exports.getProfiles = async (req, res) => {
  try {
    // Build query based on filters
    const query = { isActive: true };
    
    if (req.query.gender) {
      query.gender = req.query.gender;
    }
    
    if (req.query.lookingFor) {
      query.lookingFor = req.query.lookingFor;
    }
    
    if (req.query.department) {
      query.department = { $regex: req.query.department, $options: 'i' };
    }

    if (req.query.country) {
      query.country = { $regex: req.query.country, $options: 'i' };
    }
    
    const profiles = await Profile.find(query).populate('user', 'email');
    res.status(200).json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get single profile
// @route   GET /api/profiles/:id
// @access  Public
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id).populate('user', 'email');
    
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Create profile
// @route   POST /api/profiles
// @access  Private/Admin
exports.createProfile = async (req, res) => {
  try {
    const profile = await Profile.create(req.body);
    res.status(201).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Update profile
// @route   PUT /api/profiles/:id
// @access  Private/Admin
exports.updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    // Allow update if user is admin OR if user owns the profile
    if (req.user.role !== 'admin' && profile.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this profile' });
    }

    profile = await Profile.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Delete profile
// @route   DELETE /api/profiles/:id
// @access  Private/Admin
exports.deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    await profile.deleteOne();

    res.status(200).json({ success: true, message: 'Profile deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get my profile
// @route   GET /api/profiles/me
// @access  Private
exports.getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate('user', 'email');
    
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Update my profile
// @route   PUT /api/profiles/me
// @access  Private
exports.updateMyProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user.id });

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    // Don't allow changing user reference
    delete req.body.user;

    profile = await Profile.findOneAndUpdate({ user: req.user.id }, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
