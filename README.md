# Nexora - Study Twin 🧠⚡

An intelligent, AI-powered "Study Twin" student companion and gamified learning dashboard designed for ultimate productivity, zero burnout, and optimal focus.

## 🚀 The Chosen Vertical
**Education / EdTech & Student Well-being**

This application addresses the specific pain point of student burnout during remote or intense study sessions. By merging real-time biometric-inspired simulations (Focus tracking) with a sophisticated scheduling system and gamified break hubs, the app keeps a student not only focused but psychologically refreshed.

## 💡 Approach and Logic
We wanted to create a dashboard that acts as an actual "Study Twin". Rather than punishing a user for losing focus, it provides constructive nudging and refreshing brain breaks exactly when cognitive load exceeds a healthy threshold.

The core logic hinges on:
1. **Real-time Feedback**: Generating simulated engagement variables (Focus % vs Disinterest %).
2. **Contextual AI Chat**: Recommending actions, offering study tips, and empathizing with the user dynamically through conversational interfaces.
3. **Structured Breaks**: A structured gamified hub unlocks exclusively during breaks. It redirects low-interest moments into low-stakes cognitive stimulation (Memory Matches, 2048, and rewarding a Virtual Study Plant).

## 🛠️ How The Solution Works
- **React Frontend**: A dynamic user interface designed utilizing dark-glass aesthetics (`Aceternity` vibe), providing real-time timer countdowns, AR scanner simulations, and voice command controls.
- **Node/Express Backend**: Handles secure JWT user authentication and bridges the connection between the frontend and Google API networks securely.
- **Refresher Game Hub**: When a student gets tired or the timer pauses, a custom overlay allows access to curated games (Match Game for focus, 2048 for calm, Virtual Plant for longitudinal motivation).
- **Offline Backend Safety Net**: If no standard external Database exists dynamically during presentation, the server safely boots a `mongodb-memory-server` ensuring 100% live uptime and feature parity!

## ☁️ Google Services Integration
**Integration: Google Gemini (generative-ai)**
Through the `@google/generative-ai` Node SDK, the "Interactive Companion" chatbot dynamically fields responses by utilizing `gemini-1.5-flash`.
- It processes user utterances, checks conversation state context securely via Node, and returns natural-sounding prompt generation to encourage, troubleshoot, or quiz the student directly in the dashboard UI!

## 🧩 Assumptions Made
1. **Hardware Configuration**: We assume the user has a functioning webcam and microphone for testing the Real-Time Face Tracker and Voice Control integrations.
2. **Local Hosting Constraint**: Since this is a Hackathon configuration under a 1 MB codebase constraint natively, audio processing and facial tracking metrics use high-efficiency DOM logic simulation models rather than full client-download heavy ML weights (like MediaPipe) to strict adherence.
3. **API Keys**: Google Gemini API key needs to be set up as `GEMINI_API_KEY` in the backend root `.env`.

---
*Developed proudly for the Virtual Prompt Wars - Hack2Skills.*
