const fs = require('fs-extra');
const path = require('path');

// ফোল্ডার এবং ফাইল যেগুলো আমরা ইগনোর করব
const IGNORE_DIRS = ['node_modules', '.git', 'dist', 'build', '.next', 'bin', 'obj'];
const ALLOWED_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx'];

/**
 * ফোল্ডারের ভেতর থেকে সব ফাইল রিড করার ফাংশন
 * @param {string} dirPath - ফোল্ডারের পাথ
 * @param {Array} arrayOfFiles - রিকার্সিভলি ফাইল জমানোর অ্যারে
 */
const getAllFiles = (dirPath, arrayOfFiles = []) => {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    
    if (fs.statSync(fullPath).isDirectory()) {
      if (!IGNORE_DIRS.includes(file)) {
        getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      const ext = path.extname(file);
      if (ALLOWED_EXTENSIONS.includes(ext)) {
        arrayOfFiles.push(fullPath);
      }
    }
  });

  return arrayOfFiles;
};

/**
 * ফাইলগুলোর কন্টেন্ট রিড করার মেইন ফাংশন
 * @param {string} directoryPath 
 * @returns {Array} - [{ fileName, content }]
 */
const getFilesContent = async (directoryPath) => {
  try {
    const files = getAllFiles(directoryPath);
    const contents = [];

    for (const filePath of files) {
      const content = await fs.readFile(filePath, 'utf8');
      const relativePath = path.relative(directoryPath, filePath);
      
      contents.push({
        fileName: relativePath,
        content: content
      });
    }

    return contents;
  } catch (error) {
    console.error('Error reading files:', error);
    throw new Error('Failed to parse repository files');
  }
};

module.exports = {
  getFilesContent
};
