const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  firstName: {
    type: String,
    required: [true, 'Please provide first name'],
    trim: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: [true, 'Please provide last name'],
    trim: true,
    maxlength: 50
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: [true, 'Please specify gender']
  },
  hobbies: {
    type: String,
    required: [true, 'Please provide hobbies']
  },
  country: {
    type: String,
    required: [true, 'Please provide country']
  },
  department: {
    type: String,
    default: 'Not specified'
  },
  interests: {
    type: String,
    default: ''
  },
  city: {
    type: String,
    default: ''
  },
  bio: {
    type: String,
    maxlength: 500
  },
  photo: {
    type: String,
    default: 'img/default-avatar.png'
  },
  lookingFor: {
    type: String,
    enum: ['friendship', 'relationship', 'study-partner', 'any'],
    default: 'any'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Virtual for full name
ProfileSchema.virtual('name').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Ensure virtuals are included in JSON
ProfileSchema.set('toJSON', { virtuals: true });
ProfileSchema.set('toObject', { virtuals: true });

// Update the updatedAt field before saving
ProfileSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Profile', ProfileSchema);
