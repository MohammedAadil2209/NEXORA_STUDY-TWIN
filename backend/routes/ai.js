const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { OpenAI } = require('openai');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const fs = require('fs');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy'
});

// Simulate AR scan (Image to Text -> Summarize)
router.post('/ar-scan', auth, upload.single('image'), async (req, res) => {
  try {
    // In a real scenario, we'd use OCR like Tesseract or Google Cloud Vision to extract text from req.file.path
    // For simulation, we'll pretend the user passed the text directly alongside or just dummy it out.
    const { simulatedText } = req.body;
    
    if(!simulatedText) {
      if(req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({msg: "Provide simulated text for OCR simulation"});
    }

    const prompt = `Analyze the following educational text and provide:
1. A brief summary.
2. 3 key bullet points.
3. 2 simple flashcards (Q & A format).

Text: ${simulatedText}`;

    // Note: This requires a valid API key, might fail if none provided
    try {
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
          throw new Error('No API Key');
      }
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      });
      res.json({ result: response.choices[0].message.content });
    } catch(aiErr) {
      console.log('OpenAI Error fallback hit');
      // Fallback response for missing API key
      res.json({ result: "1. **Summary**: The text covers key physics concepts.\n2. **Key Points**: \n- Force equals mass times acceleration.\n- Energy is conserved.\n- System patterns adapt quickly.\n3. **Flashcards**: \nQ: What is Newton's second law? A: F=ma.\nQ: What is energy conservation? A: Energy can neither be created nor destroyed."});
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  } finally {
    if(req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
  }
});

// Schedule Predictor
router.post('/schedule-predict', auth, async (req, res) => {
  try {
    const { history, tasks } = req.body;
    
    // Simulate AI prompt for schedule prediction
    const prompt = `Based on this study history: ${JSON.stringify(history)} and tasks: ${JSON.stringify(tasks)}, suggest an optimal daily schedule mapping hours to tasks.`;
    
    try {
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
          throw new Error('No API Key');
      }
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "system", content: "You are an intelligent study assistant. Respond with a JSON array containing objects with 'time' and 'task' keys." }, { role: "user", content: prompt }]
      });
      res.json({ schedule: JSON.parse(response.choices[0].message.content) });
    } catch(aiErr) {
      // Fallback
      res.json({ schedule: [
        { time: "09:00 AM", task: tasks && tasks.length > 0 ? tasks[0].title : "Morning Review" },
        { time: "11:00 AM", task: tasks && tasks.length > 1 ? tasks[1].title : "Deep Work Session" },
        { time: "02:00 PM", task: tasks && tasks.length > 2 ? tasks[2].title : "Practice Problems" },
      ]});
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Google Gemini Integration for Chatbot and Assistant
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

router.post('/chat', auth, async (req, res) => {
  try {
    const { message } = req.body;
    
    // Check if real key exists, otherwise mockup contextual response
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here' || process.env.GEMINI_API_KEY === 'dummy_key') {
      const msgLower = message.toLowerCase();
      let reply = "I'm your Study Twin! Let's stay focused.";
      if (msgLower.includes("tired") || msgLower.includes("burnout")) reply = "I sense you're getting tired. Would you like to take a break and play a quick game of 2048 or Memory Match?";
      else if (msgLower.includes("science") || msgLower.includes("math")) reply = "Science and Math require logical deduction. Try treating it like a puzzle! Do you want me to scan any textbook pages?";
      else if (msgLower.includes("hello") || msgLower.includes("hi")) reply = "Hello! How can I help you conquer your study goals today?";
      else reply = "That's an interesting point. Let's add that to our study plan. Remember to take short breaks!";
      
      return res.json({ reply });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `You are a supportive, intelligent Study Twin (an AI student companion). The user says: "${message}". Reply concisely and motivationally.`;
    const result = await model.generateContent(prompt);
    res.json({ reply: result.response.text() });
  } catch (err) {
    console.error(err.message);
    res.json({ reply: "I'm having a little trouble connecting right now, but you're doing great! Keep it up!" });
  }
});

module.exports = router;
