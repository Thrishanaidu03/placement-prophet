import React, { useState, useEffect } from 'react';

function App() {
  const [resumeScore, setResumeScore] = useState(null);
  const [resumeFeedback, setResumeFeedback] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [companyPredictions, setCompanyPredictions] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [userProgress, setUserProgress] = useState({
    testsCompleted: 0,
    interviewsPracticed: 0,
    skillsImproved: 0,
    lastActive: new Date().toLocaleDateString()
  });

  // Load saved progress on component mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('placementProgress');
    const savedResumeScore = localStorage.getItem('resumeScore');
    
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
    if (savedResumeScore) {
      setResumeScore(parseInt(savedResumeScore));
      generateCompanyPredictions(parseInt(savedResumeScore));
    }
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    localStorage.setItem('placementProgress', JSON.stringify(userProgress));
    if (resumeScore) {
      localStorage.setItem('resumeScore', resumeScore.toString());
    }
  }, [userProgress, resumeScore]);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      analyzeResume();
    }
  };

  const analyzeResume = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAnalysis = {
      score: Math.floor(Math.random() * 25) + 70, // 70-95
      feedback: [
        "✅ Strong technical skills in JavaScript & React",
        "✅ Good project descriptions with modern tech stack", 
        "❌ Missing GitHub portfolio links",
        "❌ Need more quantifiable achievements",
        "💡 Add database skills (MongoDB, SQL)",
        "💡 Include system design knowledge",
        "✅ Excellent problem-solving skills",
        "❌ Limited internship experience"
      ]
    };

    setResumeScore(mockAnalysis.score);
    setResumeFeedback(mockAnalysis.feedback);
    generateCompanyPredictions(mockAnalysis.score);
    setIsAnalyzing(false);
    
    // Update progress
    setUserProgress(prev => ({
      ...prev,
      skillsImproved: prev.skillsImproved + 1,
      lastActive: new Date().toLocaleDateString()
    }));
  };

  const generateCompanyPredictions = (score) => {
    let companies = [];
    
    if (score >= 90) {
      companies = [
        { name: "Google", probability: "85%", match: "Excellent", salary: "₹18-25 LPA" },
        { name: "Microsoft", probability: "82%", match: "Excellent", salary: "₹16-22 LPA" },
        { name: "Amazon", probability: "78%", match: "Very Good", salary: "₹17-24 LPA" }
      ];
    } else if (score >= 80) {
      companies = [
        { name: "Infosys", probability: "88%", match: "Excellent", salary: "₹6-9 LPA" },
        { name: "TCS", probability: "85%", match: "Very Good", salary: "₹5-8 LPA" },
        { name: "Wipro", probability: "82%", match: "Very Good", salary: "₹5-8 LPA" },
        { name: "Accenture", probability: "79%", match: "Good", salary: "₹7-10 LPA" }
      ];
    } else if (score >= 70) {
      companies = [
        { name: "Cognizant", probability: "85%", match: "Very Good", salary: "₹6-9 LPA" },
        { name: "Capgemini", probability: "80%", match: "Good", salary: "₹5-8 LPA" },
        { name: "Tech Mahindra", probability: "75%", match: "Good", salary: "₹4-7 LPA" }
      ];
    } else {
      companies = [
        { name: "Startups", probability: "70%", match: "Fair", salary: "₹3-6 LPA" },
        { name: "Service-Based", probability: "65%", match: "Fair", salary: "₹3-5 LPA" }
      ];
    }

    setCompanyPredictions(companies);
  };

  const startMockInterview = () => {
    setUserProgress(prev => ({
      ...prev,
      interviewsPracticed: prev.interviewsPracticed + 1,
      lastActive: new Date().toLocaleDateString()
    }));
    alert("🎤 Mock Interview Started!\n\nQuestion: 'Tell me about your most challenging project?'\n\nPractice your answer for 2 minutes!");
  };

  const takeAptitudeTest = () => {
    setUserProgress(prev => ({
      ...prev,
      testsCompleted: prev.testsCompleted + 1,
      lastActive: new Date().toLocaleDateString()
    }));
    alert("📊 Starting Aptitude Test!\n\n30 Questions • 45 Minutes\n\nTopics: Quantitative, Logical, Verbal");
  };

  const getStudyPlan = () => {
    const plan = `
    📚 YOUR 30-DAY STUDY PLAN:
    
    Week 1-2: Core Technical
    • 50 DSA Problems
    • 2 React Projects
    • System Design Basics
    
    Week 3: Aptitude
    • Quantitative Practice
    • Logical Reasoning
    • Verbal Ability
    
    Week 4: Interview Prep
    • 10 Mock Interviews
    • Resume Polish
    • Company Research
    `;
    alert(plan);
  };

  const resetProgress = () => {
    localStorage.removeItem('placementProgress');
    localStorage.removeItem('resumeScore');
    setResumeScore(null);
    setResumeFeedback([]);
    setCompanyPredictions(null);
    setUserProgress({
      testsCompleted: 0,
      interviewsPracticed: 0,
      skillsImproved: 0,
      lastActive: new Date().toLocaleDateString()
    });
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          marginBottom: '10px', 
          color: 'white',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          🚀 Placement Prophet
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'white', opacity: 0.9 }}>
          AI-Powered Placement Readiness Tracker
        </p>
        <button 
          onClick={resetProgress}
          style={{
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.3)',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '12px',
            marginTop: '10px'
          }}
        >
          🔄 Reset Progress
        </button>
      </div>

      {/* Progress Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        maxWidth: '1000px',
        margin: '0 auto 30px',
        background: 'rgba(255,255,255,0.1)',
        padding: '20px',
        borderRadius: '15px',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{userProgress.testsCompleted}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Tests Completed</div>
        </div>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{userProgress.interviewsPracticed}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Mock Interviews</div>
        </div>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{userProgress.skillsImproved}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Skills Improved</div>
        </div>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{userProgress.lastActive}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Last Active</div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '20px',
        maxWidth: '1300px',
        margin: '0 auto'
      }}>

        {/* Placement Readiness Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#2d3748', marginBottom: '20px', fontSize: '1.5rem' }}>
            🎯 Your Placement Readiness
          </h2>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              marginBottom: '10px'
            }}>
              {resumeScore || 75}%
            </div>
            <div style={{
              width: '100%',
              height: '20px',
              background: '#e2e8f0',
              borderRadius: '10px',
              overflow: 'hidden',
              marginBottom: '15px'
            }}>
              <div style={{
                width: `${resumeScore || 75}%`,
                height: '100%',
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                borderRadius: '10px',
                transition: 'width 1s ease-in-out'
              }}></div>
            </div>
            <p style={{ color: '#718096', fontSize: '14px' }}>
              {resumeScore >= 80 ? '🎉 Excellent! Ready for top companies!' : 
               resumeScore >= 70 ? '👍 Good! Focus on resume improvements' : 
               '💪 Keep working! You can do it!'}
            </p>
          </div>
        </div>

        {/* AI Resume Analyzer */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#2d3748', marginBottom: '20px', fontSize: '1.5rem' }}>
            {isAnalyzing ? '🔍 Analyzing Resume...' : '🤖 AI Resume Analyzer'}
          </h2>
          
          {isAnalyzing ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                border: '5px solid #f3f3f3',
                borderTop: '5px solid #667eea',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 20px'
              }}></div>
              <p style={{ color: '#718096' }}>AI is analyzing your resume...</p>
            </div>
          ) : !resumeScore ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                border: '2px dashed #cbd5e0',
                borderRadius: '12px',
                padding: '30px',
                marginBottom: '15px',
                background: '#f7fafc'
              }}>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" style={{
                  background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                  color: 'white',
                  padding: '15px 30px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'inline-block',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}>
                  📄 Upload & Analyze Resume
                </label>
                <p style={{ color: '#718096', marginTop: '10px', fontSize: '14px' }}>
                  Supports PDF, DOC, DOCX • AI-powered analysis
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: resumeScore >= 80 ? '#38a169' : 
                         resumeScore >= 70 ? '#d69e2e' : '#e53e3e'
                }}>
                  {resumeScore}%
                </div>
                <p style={{ color: '#718096' }}>Resume Quality Score</p>
              </div>
              
              <div style={{ 
                maxHeight: '200px', 
                overflowY: 'auto',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '10px'
              }}>
                {resumeFeedback.map((item, index) => (
                  <div key={index} style={{
                    padding: '8px 12px',
                    margin: '5px 0',
                    background: item.includes('✅') ? '#f0fff4' : 
                               item.includes('❌') ? '#fff5f5' : 
                               item.includes('💡') ? '#fffaf0' : '#f7fafc',
                    borderRadius: '6px',
                    fontSize: '14px',
                    borderLeft: `4px solid ${
                      item.includes('✅') ? '#38a169' : 
                      item.includes('❌') ? '#e53e3e' : 
                      item.includes('💡') ? '#d69e2e' : '#a0aec0'
                    }`
                  }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Company Predictions */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#2d3748', marginBottom: '20px', fontSize: '1.5rem' }}>
            🏢 Company Predictions
          </h2>
          
          {companyPredictions ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {companyPredictions.map((company, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: '#f7fafc',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                      {company.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#718096' }}>
                      {company.match} • {company.salary}
                    </div>
                  </div>
                  <div style={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>
                    {company.probability}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>
              Upload your resume to see company predictions!
            </div>
          )}
        </div>

        {/* Skills & Actions */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#2d3748', marginBottom: '20px', fontSize: '1.5rem' }}>
            💪 Skills & Actions
          </h2>

          {/* Skills Progress */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '15px', color: '#4a5568' }}>
              Skill Progress
            </h3>
            {[
              { skill: 'JavaScript', level: 85, demand: 'High' },
              { skill: 'React.js', level: 70, demand: 'High' },
              { skill: 'Node.js', level: 60, demand: 'Medium' },
              { skill: 'DSA', level: 75, demand: 'High' },
              { skill: 'Communication', level: 65, demand: 'High' }
            ].map((item, index) => (
              <div key={index} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontWeight: 'bold' }}>{item.skill}</span>
                  <span style={{ 
                    color: item.demand === 'High' ? '#e53e3e' : 
                           item.demand === 'Medium' ? '#d69e2e' : '#38a169',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {item.demand} Demand
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  background: '#e2e8f0',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${item.level}%`,
                    height: '100%',
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    borderRadius: '4px',
                    transition: 'width 1s ease-in-out'
                  }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button 
              onClick={startMockInterview}
              style={{
                background: 'linear-gradient(45deg, #9C27B0, #8E24AA)',
                color: 'white',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              💬 Practice Mock Interview
            </button>
            <button 
              onClick={takeAptitudeTest}
              style={{
                background: 'linear-gradient(45deg, #2196F3, #1976D2)',
                color: 'white',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
              📊 Take Aptitude Test
            </button>
            <button 
              onClick={getStudyPlan}
              style={{
                background: 'linear-gradient(45deg, #FF9800, #F57C00)',
                color: 'white',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
              🎯 Get Study Plan
            </button>
          </div>
        </div>

      </div>

      {/* Add CSS for spinner */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>

      {/* Footer */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '40px', 
        color: 'white', 
        opacity: 0.8,
        fontSize: '14px'
      }}>
        Built with ❤️ for HACKNEX 2025 • Solo Developer Project
      </div>
    </div>
  );
}

export default App;