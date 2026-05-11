const unzipper = require('unzipper');
const fs = require('fs-extra');
const path = require('path');

/**
 * জিপ ফাইল আনজিপ করার ফাংশন
 * @param {string} zipFilePath 
 * @returns {string} - আনজিপ করা ফোল্ডারের পাথ
 */
const processZipFile = async (zipFilePath) => {
  try {
    const extractPath = zipFilePath.replace('.zip', '_extracted');
    await fs.ensureDir(extractPath);

    await fs.createReadStream(zipFilePath)
      .pipe(unzipper.Extract({ path: extractPath }))
      .promise();

    return extractPath;
  } catch (error) {
    console.error('Error unzipping file:', error);
    throw new Error('Failed to process zip file');
  }
};

module.exports = {
  processZipFile
};
