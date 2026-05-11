const simpleGit = require('simple-git');
const path = require('path');
const fs = require('fs-extra');

const git = simpleGit();

/**
 * Clones a GitHub repository to a temporary directory
 * @param {string} repoUrl - The URL of the GitHub repository
 * @returns {string} - The path to the cloned repository
 */
const cloneRepo = async (repoUrl) => {
  try {
    const repoName = repoUrl.split('/').pop().replace('.git', '');
    const folderName = `${repoName}-${Date.now()}`;
    const targetPath = path.join(__dirname, '../../temp_repos', folderName);

    // Create the directory if it doesn't exist
    await fs.ensureDir(targetPath);

    console.log(`Cloning ${repoUrl} to ${targetPath}...`);
    await git.clone(repoUrl, targetPath);
    console.log('Cloning completed.');

    return targetPath;
  } catch (error) {
    console.error('Error cloning repository:', error);
    throw new Error('Failed to clone repository');
  }
};

module.exports = {
  cloneRepo
};
