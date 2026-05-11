const Review = require('../models/Review');
const githubService = require('../services/githubService');
const parserService = require('../services/parserService');
const aiService = require('../services/aiService');
const fileService = require('../services/fileService');
const fs = require('fs-extra');

const analyzeCodeReview = async (req, res) => {
  let projectPath = '';
  let isTemp = false; // GitHub হলে ট্রু হবে যাতে পরে ডিলিট করা যায়

  try {
    const { repoUrl } = req.body;
    let reviewType = 'file';

    // ১. সোর্স আইডেন্টিফাই করা (GitHub নাকি File Upload)
    if (repoUrl) {
      reviewType = 'github';
      projectPath = await githubService.cloneRepo(repoUrl);
      isTemp = true;
    } else if (req.file) {
      reviewType = 'file';
      if (req.file.originalname.endsWith('.zip')) {
        projectPath = await fileService.processZipFile(req.file.path);
      } else {
        // যদি সিঙ্গেল ফাইল হয়, তবে সেই ফোল্ডারটিই পাথ
        projectPath = req.file.destination;
      }
    } else {
      return res.status(400).json({ error: 'Please provide a GitHub URL or upload a file.' });
    }

    // ২. কোড পার্স করা (ফাইল রিড করা)
    const filesContent = await parserService.getFilesContent(projectPath);

    if (filesContent.length === 0) {
      return res.status(400).json({ error: 'No valid code files found to analyze.' });
    }

    // ৩. AI দিয়ে অ্যানালাইজ করা
    const aiFeedback = await aiService.analyzeCode(filesContent);

    // ৪. ডাটাবেসে সেভ করা
    const newReview = new Review({
      repoUrl: repoUrl || null,
      fileName: req.file ? req.file.originalname : 'GitHub Repo',
      reviewType,
      feedback: aiFeedback,
      status: 'completed'
    });

    await newReview.save();

    // ৫. সাকসেস রেসপন্স পাঠানো
    res.status(201).json({
      message: 'Analysis completed successfully!',
      data: newReview
    });

    // Cleanup: ক্লোন করা রিপো ডিলিট করা (ঐচ্ছিক, আপাতত অফ রাখছি যদি পরে চেক করতে চান)
    // if (isTemp) await fs.remove(projectPath);

  } catch (error) {
    console.error('Controller Error:', error);
    res.status(500).json({ error: error.message || 'Something went wrong during analysis.' });
  }
};

module.exports = {
  analyzeCodeReview
};
