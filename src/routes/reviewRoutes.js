const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const upload = require('../utils/multerConfig');

// API: /api/reviews/analyze
// এটি GitHub URL এবং File Upload - দুইটাই হ্যান্ডেল করতে পারে
router.post('/analyze', upload.single('codeFile'), reviewController.analyzeCodeReview);

// আপনি চাইলে সব রিভিউ লিস্ট দেখার জন্য আরেকটি রাউট যোগ করতে পারেন
// router.get('/history', reviewController.getReviewHistory);

module.exports = router;
