const Match = require('../models/Match');
const Profile = require('../models/Profile');

// @desc    Get all matches
// @route   GET /api/matches
// @access  Public
exports.getMatches = async (req, res) => {
  try {
    const matches = await Match.find()
      .populate('requester', 'firstName lastName')
      .populate('recipient', 'firstName lastName');
    res.status(200).json(matches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get single match
// @route   GET /api/matches/:id
// @access  Public
exports.getMatch = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate('requester', 'firstName lastName')
      .populate('recipient', 'firstName lastName');
    
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    res.status(200).json({ success: true, data: match });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Create match request
// @route   POST /api/matches
// @access  Private/Admin
exports.createMatch = async (req, res) => {
  try {
    const { requester, recipient, message } = req.body;

    // Check if both profiles exist
    const requesterProfile = await Profile.findById(requester);
    const recipientProfile = await Profile.findById(recipient);

    if (!requesterProfile || !recipientProfile) {
      return res.status(404).json({ success: false, message: 'One or both profiles not found' });
    }

    // Check if match already exists
    const existingMatch = await Match.findOne({ requester, recipient });
    if (existingMatch) {
      return res.status(400).json({ success: false, message: 'Match request already exists' });
    }

    const match = await Match.create({
      requester,
      recipient,
      message
    });

    res.status(201).json({ success: true, data: match });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Update match (accept/reject)
// @route   PUT /api/matches/:id
// @access  Private/Admin
exports.updateMatch = async (req, res) => {
  try {
    let match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    match = await Match.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: match });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Delete match
// @route   DELETE /api/matches/:id
// @access  Private/Admin
exports.deleteMatch = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    await match.deleteOne();

    res.status(200).json({ success: true, message: 'Match deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get my matches
// @route   GET /api/matches/me
// @access  Private
exports.getMyMatches = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const matches = await Match.find({
      $or: [
        { requester: profile._id },
        { recipient: profile._id }
      ]
    })
      .populate('requester', 'firstName lastName photo')
      .populate('recipient', 'firstName lastName photo');

    res.status(200).json({ success: true, data: matches });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Send match request (for logged in user)
// @route   POST /api/matches/request/:profileId
// @access  Private
exports.sendMatchRequest = async (req, res) => {
  try {
    const myProfile = await Profile.findOne({ user: req.user.id });
    
    if (!myProfile) {
      return res.status(404).json({ success: false, message: 'Your profile not found' });
    }

    const recipientProfile = await Profile.findById(req.params.profileId);
    if (!recipientProfile) {
      return res.status(404).json({ success: false, message: 'Recipient profile not found' });
    }

    // Check if match already exists
    const existingMatch = await Match.findOne({
      $or: [
        { requester: myProfile._id, recipient: recipientProfile._id },
        { requester: recipientProfile._id, recipient: myProfile._id }
      ]
    });

    if (existingMatch) {
      return res.status(400).json({ success: false, message: 'Match request already exists' });
    }

    const match = await Match.create({
      requester: myProfile._id,
      recipient: recipientProfile._id,
      message: req.body.message || ''
    });

    res.status(201).json({ success: true, data: match });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Respond to match request
// @route   PUT /api/matches/respond/:matchId
// @access  Private
exports.respondToMatch = async (req, res) => {
  try {
    const myProfile = await Profile.findOne({ user: req.user.id });
    
    if (!myProfile) {
      return res.status(404).json({ success: false, message: 'Your profile not found' });
    }

    const match = await Match.findById(req.params.matchId);

    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    // Only recipient can respond
    if (match.recipient.toString() !== myProfile._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to respond to this match' });
    }

    const { status } = req.body;
    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status. Use "accepted" or "rejected"' });
    }

    match.status = status;
    await match.save();

    res.status(200).json({ success: true, data: match });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
