import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './Dashboard';
import { 
  Brain, Zap, ScanEye, Mic, ArrowRight,
  TrendingUp, Clock, Calendar, CheckCircle,
  MessageCircle, Globe, Mail, Sun, Moon
} from 'lucide-react';
import './index.css';

const Navbar = ({ onLogin }) => (
  <nav className="navbar">
    <div className="container flex justify-between items-center w-full">
      <div className="logo">NEXORA</div>
      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it Works</a>
        <a href="#intelligence">Intelligence</a>
      </div>
      <button className="btn btn-primary" onClick={onLogin} style={{ padding: '8px 20px', fontSize: '14px' }}>Get Started</button>
    </div>
  </nav>
);

const Hero = ({ onLogin }) => (
  <section className="hero">
    <div className="container grid">
      <div className="hero-content">
        <h1 className="text-gradient">Your AI Study Twin That Thinks, Plans, and Learns With You.</h1>
        <p>An intelligent system that adapts to your study habits, predicts burnout, and transforms how you learn using AI, AR, and voice.</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={onLogin} style={{ display: 'flex', gap: '8px' }}>
            Get Started Free <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary">See How It Works</button>
        </div>
      </div>
      <div className="hero-visual" style={{display:'flex', justifyContent:'center', alignItems:'center'}}>
        <div style={{width:'80%', background:'linear-gradient(135deg, var(--surface) 0%, rgba(var(--accent-rgb), 0.2) 100%)', borderRadius:'24px', border:'1px solid var(--accent)', boxShadow:'0 20px 40px rgba(0,0,0,0.3)', padding:'24px', display:'flex', flexDirection:'column', gap:'12px'}}>
           <div style={{display:'flex', gap:'8px', marginBottom:'16px'}}>
              <div style={{width:'12px', height:'12px', borderRadius:'50%', background:'#FF5F56'}}></div>
              <div style={{width:'12px', height:'12px', borderRadius:'50%', background:'#FFBD2E'}}></div>
              <div style={{width:'12px', height:'12px', borderRadius:'50%', background:'#27C93F'}}></div>
           </div>
           <div style={{width:'100%', height:'120px', background:'var(--bg)', borderRadius:'12px'}}></div>
           <div style={{display:'flex', gap:'12px'}}>
              <div style={{flex:1, height:'80px', background:'var(--bg)', borderRadius:'12px'}}></div>
              <div style={{flex:1, height:'80px', background:'var(--bg)', borderRadius:'12px'}}></div>
           </div>
        </div>
      </div>
    </div>
  </section>
);

const TrustStrip = () => (
  <section className="trust-strip">
    <div className="container trust-grid">
      <div className="trust-item">
        <div className="trust-icon"><Brain size={24} /></div>
        <span>AI-Powered Personalization</span>
      </div>
      <div className="trust-item">
        <div className="trust-icon"><TrendingUp size={24} /></div>
        <span>Burnout Prevention Engine</span>
      </div>
      <div className="trust-item">
        <div className="trust-icon"><ScanEye size={24} /></div>
        <span>AR Smart Learning</span>
      </div>
      <div className="trust-item">
        <div className="trust-icon"><Mic size={24} /></div>
        <span>Voice-Controlled Productivity</span>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="section container">
    <div className="section-header">
      <h2 className="text-gradient">Core Features</h2>
      <p>A suite of cutting-edge tools designed to maximize learning efficiency.</p>
    </div>
    
    <div className="features-grid">
      <div className="feature-card card-3d">
        <div className="feature-icon"><Brain /></div>
        <h3>AI Study Twin</h3>
        <p>Your personalized digital counterpart that evolves with every study session.</p>
        <ul className="feature-list">
          <li><CheckCircle size={18} /> Learns study patterns & focus time</li>
          <li><CheckCircle size={18} /> Predicts optimal study schedule</li>
          <li><CheckCircle size={18} /> Adapts daily plans automatically</li>
        </ul>
      </div>

      <div className="feature-card card-3d">
        <div className="feature-icon"><Zap /></div>
        <h3>Burnout Prevention</h3>
        <p>Proactive monitoring to keep you performing at your absolute best without fatigue.</p>
        <ul className="feature-list">
          <li><CheckCircle size={18} /> Monitors workload and breaks</li>
          <li><CheckCircle size={18} /> Detects fatigue early</li>
          <li><CheckCircle size={18} /> Sends intelligent alerts</li>
        </ul>
      </div>

      <div className="feature-card card-3d">
        <div className="feature-icon"><ScanEye /></div>
        <h3>AR Study Assistant</h3>
        <p>Bridge the physical and digital with our breakthrough augmented reality tools.</p>
        <ul className="feature-list">
          <li><CheckCircle size={18} /> Scan textbooks instantly</li>
          <li><CheckCircle size={18} /> Generates summaries & flashcards</li>
          <li><CheckCircle size={18} /> Real-time camera highlighting</li>
        </ul>
      </div>

      <div className="feature-card card-3d">
        <div className="feature-icon"><Mic /></div>
        <h3>Voice-Controlled System</h3>
        <p>Interact hands-free. Keep your eyes on the material and let your voice guide the way.</p>
        <ul className="feature-list">
          <li><CheckCircle size={18} /> Hands-free commands</li>
          <li><CheckCircle size={18} /> Task creation & focus mode</li>
          <li><CheckCircle size={18} /> AI reads summaries aloud</li>
        </ul>
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="how-it-works" className="section" style={{ backgroundColor: 'var(--surface)' }}>
    <div className="container">
      <div className="section-header">
        <h2 className="text-gradient">How At-Home Setup Works</h2>
        <p>Four simple steps to a radically more intelligent study routine.</p>
      </div>

      <div className="flow-container">
        <div className="flow-step">
          <div className="step-number">1</div>
          <h4>Input Content</h4>
          <p>Add tasks or use voice to tell Nexora what you need to study.</p>
        </div>
        <div className="flow-step">
          <div className="step-number">2</div>
          <h4>AI Analyze</h4>
          <p>Nexora processes your past behavior and current cognitive load.</p>
        </div>
        <div className="flow-step">
          <div className="step-number">3</div>
          <h4>Get Schedule</h4>
          <p>A smart, highly-optimized schedule is securely generated.</p>
        </div>
        <div className="flow-step">
          <div className="step-number">4</div>
          <h4>Track & Adapt</h4>
          <p>The system monitors, learns, and continually improves your plan.</p>
        </div>
      </div>
    </div>
  </section>
);

const Intelligence = () => (
  <section id="intelligence" className="section intelligence">
    <div className="container grid">
      <div>
        <h2 style={{ fontSize: '48px', marginBottom: '24px' }}>The Intelligence Logic</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', marginBottom: '40px' }}>
          Nexora runs on a specialized neural network designed purely for cognitive preservation and learning velocity.
        </p>

        <div className="intel-block">
          <h4><ScanEye size={20} /> Detects</h4>
          <p>Study hours, break intervals, and micro-patterns of distraction.</p>
        </div>
        <div className="intel-block">
          <h4><TrendingUp size={20} /> Predicts</h4>
          <p>Your focus peaks throughout the day and critical burnout risk periods.</p>
        </div>
        <div className="intel-block">
          <h4><Zap size={20} /> Adapts</h4>
          <p>Real-time calendar shifting and schedule block optimization.</p>
        </div>
      </div>
      
      <div className="intel-visual">
        <div style={{ textAlign: 'center', width: '100%' }}>
          <Brain size={64} color="var(--accent)" style={{ margin: '0 auto 24px', animation: 'pulse 2s infinite' }} />
          <div className="wave-line"></div>
          <p style={{ marginTop: '24px', color: 'var(--accent)', fontWeight: '600', letterSpacing: '2px' }}>NEURAL PROCESSING ACTIVE</p>
        </div>
      </div>
    </div>
  </section>
);

const WhyNexora = () => (
  <section className="section why-nexora">
    <div className="container">
      <h2 className="huge-statement">
        "Not a productivity app.<br/> <span className="text-gradient">An intelligent learning system.</span>"
      </h2>
      <div className="points-grid">
        <div className="point-pill">🚀 Combines AI + AR + Voice</div>
        <div className="point-pill">⚡ Real-time adaptive behavior</div>
        <div className="point-pill">🏆 Focuses on performance, not tasks</div>
      </div>
    </div>
  </section>
);

const AppPreview = () => (
  <section className="section app-preview container">
    <div className="section-header">
      <h2 className="text-gradient">Experience Nexora Anywhere</h2>
      <p>Seamlessly transition from your immersive desk setup to studying on the go.</p>
    </div>
    <div className="grid">
      <div className="app-mockup-wrapper" style={{display:'flex', justifyContent:'center'}}>
        <div style={{width:'200px', height:'400px', background:'var(--surface)', border:'8px solid var(--text-main)', borderRadius:'32px', padding:'16px', display:'flex', flexDirection:'column', gap:'12px', boxShadow:'0 20px 40px rgba(0,0,0,0.4)', position:'relative', overflow:'hidden'}}>
           <div style={{position:'absolute', top:0, left:'50%', transform:'translateX(-50%)', width:'60px', height:'20px', background:'var(--text-main)', borderBottomLeftRadius:'12px', borderBottomRightRadius:'12px'}}></div>
           <div style={{width:'100%', height:'80px', background:'var(--bg)', borderRadius:'12px', marginTop:'24px'}}></div>
           <div style={{width:'100%', height:'60px', background:'rgba(var(--accent-rgb), 0.3)', borderRadius:'12px'}}></div>
           <div style={{width:'100%', height:'60px', background:'rgba(var(--accent-rgb), 0.3)', borderRadius:'12px'}}></div>
        </div>
      </div>
      <div style={{ paddingLeft: '40px' }}>
        <h3 style={{ fontSize: '32px', marginBottom: '24px' }}>The Power of AI in Your Pocket</h3>
        <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '32px' }}>
          Our fully native mobile application brings the entire intelligence suite to your phone. 
          Use the AR camera to scan physical textbooks, trigger voice-assistant commands on your commute, 
          and track burnout metrics instantly.
        </p>
        <ul className="feature-list" style={{ marginBottom: '40px' }}>
          <li><CheckCircle size={20} /> Instant textbook AR scanning</li>
          <li><CheckCircle size={20} /> On-the-go voice commands</li>
          <li><CheckCircle size={20} /> Live sync with dashboard</li>
        </ul>
        <button className="btn btn-primary">Download the App</button>
      </div>
    </div>
  </section>
);

const CTA = ({ onLogin }) => (
  <section className="cta-section">
    <div className="container">
      <h2>Start Studying Smarter Today.</h2>
      <p>Let AI optimize your learning, protect your focus, and maximize your results.</p>
      <button className="btn" onClick={onLogin} style={{ backgroundColor: 'white', color: 'var(--primary)', padding: '16px 40px', fontSize: '18px' }}>
        Join NEXORA Now
      </button>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <div className="footer-logo">NEXORA</div>
          <p>Your AI Study Twin that thinks, plans, and learns with you. Protect your focus and maximize performance.</p>
          <div className="flex gap-4">
            <MessageCircle size={20} color="rgba(255,255,255,0.6)" style={{ cursor: 'pointer' }} />
            <Globe size={20} color="rgba(255,255,255,0.6)" style={{ cursor: 'pointer' }} />
            <Mail size={20} color="rgba(255,255,255,0.6)" style={{ cursor: 'pointer' }} />
          </div>
        </div>
        <div>
          <h4>Product</h4>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#">AR Scanner</a></li>
            <li><a href="#">Voice Search</a></li>
            <li><a href="#">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} Nexora. All Rights Reserved. Done from NexoraDev Studio</span>
      </div>
    </div>
  </footer>
);

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [accent, setAccent] = useState(localStorage.getItem('accent') || 'default');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem('accent', accent);
  }, [accent]);

  useEffect(() => {
    // Add smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
            behavior: 'smooth'
            });
        }
      });
    });
  }, [token]);

  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const payload = isLogin ? { email, password } : { name, email, password };
    
    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, payload);
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setShowAuth(false);
    } catch(err) {
      alert("Authentication failed. " + (err.response?.data?.msg || ""));
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const ThemeControls = () => (
    <div className="theme-controls">
      <button className="theme-btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} style={{display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-main)'}}>
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>
      <div style={{width:'1px', background:'var(--border)', margin:'0 4px'}}></div>
      <button className={`theme-btn ${accent === 'default' ? 'active' : ''}`} onClick={() => setAccent('default')} style={{background: '#4F46E5'}} title="Indigo"></button>
      <button className={`theme-btn ${accent === 'wine' ? 'active' : ''}`} onClick={() => setAccent('wine')} style={{background: '#722F37'}} title="Red Wine"></button>
      <button className={`theme-btn ${accent === 'ocean' ? 'active' : ''}`} onClick={() => setAccent('ocean')} style={{background: '#0284C7'}} title="Ocean"></button>
    </div>
  );

  if (token && user) {
    return (
      <>
        <Dashboard user={user} token={token} logout={logout} />
        <ThemeControls />
      </>
    );
  }

  return (
    <div className="app" style={{position: 'relative'}}>
      {showAuth && (
        <div style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)', zIndex:999, display:'flex', alignItems:'center', justifyContent:'center'}}>
          <div style={{background:'white', padding:'40px', borderRadius:'24px', width:'400px', maxWidth:'90%'}}>
            <div className="flex justify-between items-center" style={{marginBottom:'24px'}}>
              <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
              <button onClick={() => setShowAuth(false)} style={{fontSize:'20px'}}>&times;</button>
            </div>
            <form onSubmit={handleAuth} style={{display:'flex', flexDirection:'column', gap:'16px'}}>
              {!isLogin && (
                <input required type="text" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} style={{padding:'12px', border:'1px solid var(--border)', borderRadius:'12px', fontSize:'15px'}} />
              )}
              <input required type="email" placeholder="Email Address" value={email} onChange={e=>setEmail(e.target.value)} style={{padding:'12px', border:'1px solid var(--border)', borderRadius:'12px', fontSize:'15px'}} />
              <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{padding:'12px', border:'1px solid var(--border)', borderRadius:'12px', fontSize:'15px'}} />
              <button type="submit" className="btn btn-primary" style={{marginTop:'8px', width:'100%'}}>
                {isLogin ? 'Login' : 'Sign Up'}
              </button>
            </form>
            <p style={{textAlign:'center', marginTop:'24px', fontSize:'14px'}}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span style={{color:'var(--secondary)', cursor:'pointer', fontWeight:'600'}} onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Sign up' : 'Login'}
              </span>
            </p>
          </div>
        </div>
      )}

      <Navbar onLogin={() => setShowAuth(true)} />
      <Hero onLogin={() => setShowAuth(true)} />
      <TrustStrip />
      <Features />
      <HowItWorks />
      <Intelligence />
      <WhyNexora />
      <AppPreview />
      <CTA onLogin={() => setShowAuth(true)} />
      <Footer />
      <ThemeControls />
    </div>
  );
}

export default App;
