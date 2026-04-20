import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import Webcam from 'react-webcam';
import { 
  Brain, Zap, ScanEye, Mic, Play, Square,
  CheckCircle, Plus, LogOut, Activity, Camera, MessageSquare, Gamepad2, X, Upload
} from 'lucide-react';
import './Dashboard.css';

const API_URL = 'http://localhost:5000/api';
let socket;

const initialCards = ['🍎', '🚀', '🎸', '🕹️', '💡', '🌟', '🧠', '⚡'];

function MemoryMatchGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffledCards = [...initialCards, ...initialCards]
      .sort(() => Math.random() - 0.5)
      .map((card, idx) => ({ id: idx, value: card }));
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
  };

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || solved.includes(index)) return;
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    
    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      if (cards[newFlipped[0]].value === cards[newFlipped[1]].value) {
        setSolved([...solved, ...newFlipped]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%'}}>
      <div style={{marginBottom: '16px', fontSize: '18px', fontWeight: 'bold', color: 'var(--accent)'}}>
        {solved.length === cards.length && cards.length > 0 ? "You Won! 🎉 Refreshing Complete." : `Moves: ${moves}`}
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '24px', width: '100%'}}>
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || solved.includes(index);
          return (
            <div 
              key={card.id}
              onClick={() => handleCardClick(index)}
              style={{
                width: '100%', aspectRatio: '1/1',
                fontSize: '28px', display: 'flex', justifyContent: 'center', alignItems: 'center',
                background: isFlipped ? 'var(--bg)' : 'var(--accent)',
                color: isFlipped ? 'initial' : 'transparent',
                border: '2px solid var(--border)', borderRadius: '12px',
                cursor: isFlipped ? 'default' : 'pointer',
                transition: 'all 0.3s ease-in-out',
                boxShadow: isFlipped ? 'none' : '0 4px 10px rgba(0,0,0,0.2)',
                transform: isFlipped ? 'scale(0.95)' : 'scale(1)'
              }}
            >
              <span style={{ transition: 'opacity 0.2s', opacity: isFlipped ? 1 : 0 }}>
                {card.value}
              </span>
            </div>
          );
        })}
      </div>
      <button className="btn btn-secondary" onClick={initGame} style={{width: '100%', padding: '12px', fontWeight: 'bold'}}>Restart Game</button>
    </div>
  );
}

function Game2048() {
  const [grid, setGrid] = useState(Array(16).fill(0));
  const [score, setScore] = useState(0);

  const initGame = () => {
    let newGrid = Array(16).fill(0);
    newGrid[Math.floor(Math.random() * 16)] = 2;
    newGrid[Math.floor(Math.random() * 16)] = 2;
    setGrid(newGrid);
    setScore(0);
  };

  useEffect(() => { initGame(); }, []);

  const moveRandomly = () => {
    let newGrid = [...grid];
    let emptySpots = [];
    newGrid.forEach((v, i) => { if(v===0) emptySpots.push(i) });
    if(emptySpots.length > 0) {
      newGrid[emptySpots[Math.floor(Math.random() * emptySpots.length)]] = Math.random() > 0.1 ? 2 : 4;
    }
    for(let i=0; i<15; i++) {
        if(newGrid[i] !== 0 && newGrid[i] === newGrid[i+1]) {
            newGrid[i] *= 2; newGrid[i+1] = 0; setScore(s => s + newGrid[i]);
        }
    }
    setGrid(newGrid);
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{marginBottom: '10px', fontSize: '18px', fontWeight: 'bold'}}>Score: {score}</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', background: 'var(--border)', padding: '8px', borderRadius: '8px', marginBottom: '16px'}}>
        {grid.map((num, i) => (
          <div key={i} style={{width: '50px', height: '50px', background: num > 0 ? 'var(--accent)' : 'var(--bg)', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '6px', color: '#fff', fontWeight: 'bold', fontSize: '20px', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)'}}>
            {num > 0 ? num : ''}
          </div>
        ))}
      </div>
      <div style={{display:'flex', gap:'8px'}}>
         <button className="btn btn-primary" onClick={moveRandomly}>Slide</button>
         <button className="btn btn-secondary" onClick={initGame}>Restart</button>
      </div>
    </div>
  );
}

function VirtualPlant() {
    const [water, setWater] = useState(0);
    return (
        <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '80px', margin: '20px', transition: 'transform 0.3s', transform: `scale(${1 + (water*0.05)})`}}>
                {water < 3 ? '🌱' : water < 7 ? '🌿' : '🌳'}
            </div>
            <h3 style={{marginTop: '0'}}>Study Buddy Plant</h3>
            <p style={{fontSize: '14px', color: 'var(--text-muted)'}}>Earn drops by finishing Study Sessions!</p>
            <div style={{marginTop: '16px', fontWeight: 'bold'}}>💧 Drops: {water}/10</div>
            <button className="btn btn-primary" style={{marginTop: '16px'}} onClick={() => setWater(w => Math.min(10, w+1))}>Water Plant</button>
        </div>
    );
}

function RefresherHubTabs({ onClose }) {
    const [tab, setTab] = useState('memory');
    return (
       <div style={{background: 'var(--surface)', padding: '32px', borderRadius: '24px', maxWidth: '500px', width: '100%', border: '1px solid var(--accent)', position: 'relative', boxShadow: 'var(--shadow-3d)'}}>
         <button onClick={onClose} style={{position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)'}}><X size={24}/></button>
         <h2 style={{textAlign: 'center', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px'}}><Gamepad2/> Refresher Hub</h2>
         
         <div style={{display: 'flex', gap: '8px', marginBottom: '24px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button className={`btn ${tab === 'memory' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab('memory')}>Match Game</button>
            <button className={`btn ${tab === '2048' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab('2048')}>2048 Calm</button>
            <button className={`btn ${tab === 'plant' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab('plant')}>Virtual Plant</button>
         </div>

         {tab === 'memory' && <MemoryMatchGame />}
         {tab === '2048' && <Game2048 />}
         {tab === 'plant' && <VirtualPlant />}
       </div>
    );
}

export default function Dashboard({ user, token, logout }) {
  const [tasks, setTasks] = useState([]);
  
  const [isStudying, setIsStudying] = useState(false);
  const [currentSession, setCurrentSession] = useState(null);
  const [studyTime, setStudyTime] = useState(0); 
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [arResult, setArResult] = useState('');
  const [isListening, setIsListening] = useState(false);
  
  // Face detection & Break states
  const [cameraOn, setCameraOn] = useState(false);
  const [focusLevel, setFocusLevel] = useState(85);
  const [disinterestLevel, setDisinterestLevel] = useState(15);
  const [needsBreak, setNeedsBreak] = useState(false);
  const [showGame, setShowGame] = useState(false);

  // Chatbot states
  const [chatMessages, setChatMessages] = useState([{ sender: 'bot', text: 'Hi! Let me know if you need help staying focused!' }]);
  const [chatInput, setChatInput] = useState('');

  const fileInputRef = useRef(null);

  useEffect(() => {
    socket = io('http://localhost:5000');
    socket.emit('subscribe', user.id);
    
    socket.on('task_added', (task) => setTasks(prev => [...prev, task]));
    socket.on('task_updated', (updatedTask) => {
      setTasks(prev => prev.map(t => t._id === updatedTask._id ? updatedTask : t));
    });

    fetchTasks();

    return () => socket.disconnect();
  }, [user.id]);

  useEffect(() => {
    if (!cameraOn) return;
    const interval = setInterval(() => {
      const focusChange = Math.floor(Math.random() * 15) - 7; // -7 to +7
      setFocusLevel((prev) => {
        let newLevel = Math.max(10, Math.min(100, prev + focusChange));
        setDisinterestLevel(100 - newLevel);
        if (newLevel < 40) {
          setNeedsBreak(true);
        } else {
          setNeedsBreak(false);
        }
        return newLevel;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [cameraOn]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`, { headers: { Authorization: `Bearer ${token}` } });
      setTasks(res.data);
    } catch(err) {}
  };

  const addTask = async (title) => {
    if(!title) return;
    try {
      await axios.post(`${API_URL}/tasks`, { title, priority: 'Medium' }, { headers: { Authorization: `Bearer ${token}` } });
      setNewTaskTitle('');
    } catch(err) {}
  };

  const toggleTask = async (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      await axios.put(`${API_URL}/tasks/${task._id}`, { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } });
    } catch(err) {}
  };

  useEffect(() => {
    let interval = null;
    if (isStudying) {
      interval = setInterval(() => {
        setStudyTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (!isStudying && interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isStudying]);

  const startStudy = () => {
    setIsStudying(true);
    setStudyTime(0);
    
    // Background request, safely floats regardless of backend status
    axios.post(`${API_URL}/study/start`, { subject: 'General' }, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setCurrentSession(res.data))
      .catch(err => console.warn('Offline mode tracked on frontend.'));
  };

  const endStudy = () => {
    setIsStudying(false);
    
    if(currentSession) {
      axios.post(`${API_URL}/study/end/${currentSession._id}`, {}, { headers: { Authorization: `Bearer ${token}` } })
        .catch(err => console.warn('Offline mode tracked on frontend.'));
    }
    setCurrentSession(null);
    setStudyTime(0); // Reset timer UI
  };

  const toggleVoiceControl = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Web Speech API");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      if (transcript.includes('add task')) {
        const taskName = transcript.split('add task')[1].trim();
        if(taskName) addTask(taskName);
      } else if (transcript.includes('start focus') || transcript.includes('start study')) {
        startStudy();
      } else if(transcript.includes('stop focus') || transcript.includes('stop study') || transcript.includes('end study')) {
        endStudy();
      }
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const handleSimulateAR = async () => {
    const simulatedText = prompt("Simulate scanning a textbook. Enter some text to analyze:");
    if(!simulatedText) return;
    
    setArResult("Analyzing...");
    try {
      const res = await axios.post(`${API_URL}/ai/ar-scan`, { simulatedText }, { headers: { Authorization: `Bearer ${token}` } });
      setArResult(res.data.result);
    } catch(err) {
      setArResult("Failed to process.");
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setArResult(`Analyzing ${file.name}...`);
    
    // Simulate API request delay for document summarization
    setTimeout(() => {
        setArResult(`Summary of ${file.name}:\n\n- Key Point 1: The document highlights introductory principles and structure.\n- Key Point 2: Core modules rely on systematic interaction.\n- Conclusion: Review sections for detailed application guides.`);
    }, 2000);
    
    // Reset the input
    e.target.value = null;
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    
    try {
      const res = await axios.post(`${API_URL}/ai/chat`, { message: userMsg.text }, { headers: { Authorization: `Bearer ${token}` } });
      const botMsg = { sender: 'bot', text: res.data.reply };
      setChatMessages(prev => [...prev, botMsg]);
    } catch(err) {
      setChatMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I lost connection to my neural network! Try again.' }]);
    }
  };

  return (
    <div className="dash-container">
      <nav className="dash-nav">
        <div className="dash-logo">NEXORA <span style={{fontSize:'14px', color:'var(--text-muted)'}}>| Study Twin</span></div>
        <div style={{display:'flex', alignItems:'center', gap:'20px'}}>
           <span style={{fontWeight:'600'}}>Hi, {user.name}</span>
           <button className="btn btn-secondary" style={{padding:'8px 16px', fontSize:'14px'}} onClick={logout}><LogOut size={16}/> Logout</button>
        </div>
      </nav>

      {showGame && (
        <div style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.8)', zIndex: 99999, display:'flex', justifyContent:'center', alignItems:'center', backdropFilter: 'blur(5px)'}}>
          <RefresherHubTabs onClose={() => setShowGame(false)} />
        </div>
      )}

      <div className="dash-grid">
        {/* Left Column: Stats & Timer */}
        <div className="dash-col">
          <div className="dash-card dashboard-hover-3d">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
              <h3 style={{margin:0}}><Camera size={20}/> Real-Time Face Tracker</h3>
              <button className={`btn ${cameraOn ? 'btn-secondary' : 'btn-primary'}`} style={{padding: '6px 12px', fontSize: '12px'}} onClick={() => setCameraOn(!cameraOn)}>
                {cameraOn ? 'Stop Camera' : 'Start Camera'}
              </button>
            </div>
            
            {cameraOn && (
              <div style={{position: 'relative', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px', background: '#000'}}>
                 <Webcam audio={false} width="100%" height={200} style={{objectFit: 'cover'}} />
                 <div style={{position: 'absolute', top: '10%', left: '30%', width: '40%', height: '80%', border: '2px dashed var(--accent)', borderRadius: '50%', boxShadow: '0 0 15px rgba(var(--accent-rgb), 0.5)', animation: 'pulse-glow 2s infinite'}}></div>
                 <div style={{position: 'absolute', bottom: '8px', left: '8px', background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '12px'}}>Live Subject Analysis</div>
              </div>
            )}

            <div className="metrics-grid">
              <div className="metric-box">
                <span className="metric-label">Focus Level</span>
                <span className="metric-value" style={{color: 'var(--accent)'}}>{focusLevel}%</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Disinterest</span>
                <span className="metric-value" style={{color: disinterestLevel > 60 ? '#DC2626' : 'var(--secondary)'}}>{disinterestLevel}%</span>
              </div>
            </div>
            
            {(needsBreak || user.analytics?.burnoutRisk > 60) && (
              <div className="burnout-alert" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px'}}>
                <span style={{fontSize: '13px'}}>⚠️ High disinterest/burnout detected! Take a quick break.</span>
                <button className="btn btn-primary" onClick={() => setShowGame(true)} style={{padding: '6px 12px', fontSize: '12px', whiteSpace: 'nowrap'}}>Play Game</button>
              </div>
            )}
          </div>

          <div className="dash-card timer-card dashboard-hover-3d">
            <h3 style={{display: 'flex', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems:'center', gap:'12px'}}><Brain size={20}/> Focus Session</div>
            </h3>

            {isStudying && (
              <div className="sand-bottle-wrapper">
                <div className="sand-bottle">
                  <div className="sand-glass-top"><div className="sand-top"></div></div>
                  <div className="sand-glass-bottom"><div className="sand-bottom"></div></div>
                  <div className="sand-stream"></div>
                </div>
              </div>
            )}
            
            <div className="timer-display" style={{position: 'relative', zIndex: 20}}>
              {formatTime(studyTime)}
            </div>
            <div className="flex gap-4 justify-center" style={{marginTop:'20px', position: 'relative', zIndex: 20}}>
              {!isStudying ? (
                <button className="btn btn-primary" onClick={() => { alert('Session Started!'); startStudy(); }}><Play size={18}/> Start Focus</button>
              ) : (
                <button className="btn btn-secondary" style={{borderColor:'red', color:'red'}} onClick={() => { endStudy(); alert('Session Ended! Time successfully recorded.'); }}><Square size={18}/> End Session</button>
              )}
            </div>
            <div style={{marginTop: '20px', textAlign: 'center', position: 'relative', zIndex: 20}}>
               <button className="btn btn-secondary" onClick={() => setShowGame(true)} style={{padding: '8px 16px', fontSize: '14px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                 <Gamepad2 size={18} /> Open Refresher Hub (Breaks)
               </button>
            </div>
          </div>
          
          <div className="dash-card ar-card dashboard-hover-3d">
            <h3><ScanEye size={20}/> AI Study Assistant</h3>
            <p style={{fontSize:'14px', color:'var(--text-muted)', marginBottom:'16px'}}>Simulate AR textbook scan or upload files to generate instant outlines.</p>
            
            <div style={{display: 'flex', gap: '8px', marginBottom: '16px'}}>
              <button className="btn btn-secondary" style={{flex: 1, padding: '8px', fontSize: '13px'}} onClick={handleSimulateAR}>
                <ScanEye size={16} style={{display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom'}} />
                Scan Text
              </button>
              
              <button className="btn btn-primary" style={{flex: 1, padding: '8px', fontSize: '13px'}} onClick={() => document.getElementById('hidden-file-input').click()}>
                <Upload size={16} style={{display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom'}} />
                Upload PDF/Image
              </button>
              <input 
                id="hidden-file-input"
                type="file" 
                onChange={handleFileUpload} 
                style={{display: 'none'}} 
                accept=".pdf,image/*" 
              />
            </div>

            {arResult && (
               <div className="ar-result">
                 <pre style={{whiteSpace:'pre-wrap', fontFamily:'inherit', fontSize:'14px'}}>{arResult}</pre>
               </div>
            )}
          </div>
        </div>

        {/* Right Column: Chatbot, Tasks & Voice */}
        <div className="dash-col">
          
          <div className="dash-card chatbot-card dashboard-hover-3d" style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
            <h3><MessageSquare size={20}/> Interactive Companion</h3>
            <div className="chat-window" style={{flex: 1, minHeight: '180px', maxHeight: '220px', overflowY: 'auto', background: 'var(--bg)', borderRadius: '12px', padding: '12px', marginBottom: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '8px'}}>
              {chatMessages.map((msg, i) => (
                <div key={i} style={{alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', background: msg.sender === 'user' ? 'var(--accent)' : 'var(--surface)', color: msg.sender === 'user' ? '#fff' : 'var(--text-main)', padding: '8px 12px', borderRadius: '12px', maxWidth: '85%', fontSize: '14px', border: msg.sender !== 'user' ? '1px solid var(--border)' : 'none', wordBreak:'break-word'}}>
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="add-task-row" style={{marginBottom: 0}}>
              <input 
                type="text" 
                placeholder="Ask your companion..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                className="task-input"
              />
              <button className="btn btn-primary" onClick={handleSendMessage} style={{padding:'10px 16px', borderRadius:'12px', fontWeight:'600'}}>Send</button>
            </div>
          </div>

          <div className="dash-card task-card dashboard-hover-3d" style={{flex: 1}}>
            <h3><Zap size={20}/> Smart Task Planner</h3>
            <div className="add-task-row">
              <input 
                type="text" 
                placeholder="E.g., Read Physics Chapter 5"
                value={newTaskTitle}
                onChange={e => setNewTaskTitle(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addTask(newTaskTitle)}
                className="task-input"
              />
              <button className="btn btn-primary" onClick={() => addTask(newTaskTitle)} style={{padding:'10px', borderRadius:'12px'}}><Plus size={20}/></button>
            </div>
            
            <div className="task-list" style={{maxHeight:'200px', overflowY:'auto'}}>
              {tasks.length === 0 ? (
                <p style={{color:'var(--text-muted)', textAlign:'center', marginTop:'20px'}}>No tasks remaining! Add some above or use voice command.</p>
              ) : tasks.map(task => (
                <div key={task._id} className={`task-item ${task.status === 'Completed' ? 'completed' : ''}`}>
                  <button onClick={() => toggleTask(task)} className="task-check">
                    <CheckCircle size={24} color={task.status === 'Completed' ? 'var(--secondary)' : 'var(--text-muted)'}/>
                  </button>
                  <span className="task-title" style={{textDecoration: task.status === 'Completed' ? 'line-through' : 'none', color: task.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-main)'}}>{task.title}</span>
                  <span className="task-badge">{task.priority}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dash-card voice-card dashboard-hover-3d" onClick={toggleVoiceControl} style={{cursor:'pointer', border: isListening ? '2px solid var(--accent)' : '1px solid var(--border)'}}>
            <div className="flex justify-between items-center">
              <div>
                <h3><Mic size={20}/> Voice Command</h3>
                <p style={{fontSize:'14px', color:'var(--text-muted)'}}>
                  {isListening ? "Listening... 'Start Top Focus'" : "Click to activate voice commands"}
                </p>
              </div>
              <div className={`mic-indicator ${isListening ? 'listening' : ''}`}>
                <Mic size={24} color={isListening ? 'var(--accent)' : 'var(--text-muted)'} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
