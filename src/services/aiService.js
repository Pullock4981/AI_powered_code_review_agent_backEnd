const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");

dotenv.config();

// Gemini ইনিশিয়ালাইজ করা
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Gemini দিয়ে কোড রিভিউ করার ফাংশন
 * @param {Array} filesContent - [{ fileName, content }]
 * @returns {Object} - AI Feedback JSON
 */
const analyzeCode = async (filesContent) => {
  try {
    // Gemini 1.5 Flash মডেলটি ব্যবহার করছি (এটি অনেক দ্রুত এবং ফ্রি)
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    // কোডগুলোকে একটি টেক্সটে সাজানো
    const codeContext = filesContent
      .map(file => `File: ${file.fileName}\nContent:\n${file.content}`)
      .join('\n\n---\n\n');

    const prompt = `
      You are an expert full-stack developer and security auditor. 
      Analyze the following code files from a project.
      Detect bugs, security vulnerabilities, performance issues, and bad coding practices.

      CODE TO ANALYZE:
      ${codeContext}

      RESPONSE FORMAT (Strictly JSON):
      {
        "summary": "Overall summary of the project quality",
        "totalIssues": 5,
        "issues": [
          {
            "file": "fileName.js",
            "line": 10,
            "type": "Security/Bug/Optimization/Styling",
            "message": "Description of the issue",
            "suggestion": "How to fix it"
          }
        ],
        "score": 85
      }
    `;

    console.log('Sending code to Google Gemini for review...');
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return JSON.parse(text);
  } catch (error) {
    console.error('Error with Gemini API:', error);
    throw new Error('AI Analysis (Gemini) failed');
  }
};

module.exports = {
  analyzeCode
};
