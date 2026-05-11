const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  repoUrl: {
    type: String,
    required: false
  },
  fileName: {
    type: String,
    required: false
  },
  reviewType: {
    type: String,
    enum: ['github', 'file'],
    required: true
  },
  feedback: {
    type: Object, // Will store the JSON response from OpenAI
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Review', reviewSchema);
