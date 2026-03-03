import React, { useState } from "react";
import { Send, Youtube, Sparkles, User } from "lucide-react";
import { C, font } from "../../theme/theme.js";
import styles from "./ContentGenerator.module.css";

// import axios from "axios"; // 1. Axios import karo



const ContentGenerator = () => {
  const [inputText, setInputText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState("Script");
  const [selectedSuggestion, setSelectedSuggestion] = useState(0); 
  
  const [chatHistory, setChatHistory] = useState([
    {
      role: "ai",
      content: "I've structured the script to prioritize storytelling, as you requested. Would you like to expand on the myth-busting section?"
    }
  ]);

  const projectContext = {
    name: "AI Workforce Future",
    platform: "YouTube",
    trendTitle: "AI Replacing Entry-Level Jobs",
    score: 87,
    keywords: "#AIreplacement #FutureOfWork #YouTubeTrends"
  };

  const aiSuggestions = [
    "Create a storytelling script explaining why AI is replacing entry-level jobs.",
    "Generate a 60-sec short breaking myths around this trend.",
    "Write a controversial opinion piece to boost engagement."
  ];

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { role: "user", content: inputText };
    setChatHistory(prev => [...prev, userMessage]);
    setInputText("");
    setIsGenerating(true);

    setTimeout(() => {
      setChatHistory(prev => [...prev, { role: "ai", content: "Generating awesome content based on your prompt... ✨" }]);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div style={{ fontFamily: font, animation: "fadeIn 0.3s ease" }}>
      <div className={styles.generatorGrid}>
        
        {/* Left Panel */}
        <div className={`${styles.leftPanel} ${styles.mainContainer}`}>
          <div>
            <h3 style={{ color: C.textPrimary, fontSize: 16, marginBottom: 12 }}>Project Context</h3>
            <div style={{ color: C.textSecondary, fontSize: 13, lineHeight: 1.8 }}>
              <div>Project Name: <span style={{color: C.textPrimary}}>{projectContext.name}</span></div>
              <div style={{display: 'flex', alignItems: 'center', gap: 5}}>
                Platform: <Youtube size={14} color="#ff0000"/> <span style={{color: C.textPrimary}}>{projectContext.platform}</span>
              </div>
              <div>Selected Trend Title: <span style={{color: C.textPrimary}}>'{projectContext.trendTitle}'</span></div>
              <div>Trend Score: <span style={{color: C.accent, fontWeight: 700}}>{projectContext.score}/100</span></div>
              <div style={{marginTop: 8}}>Saved Keywords / Hashtags:<br/> <span style={{color: C.textPrimary}}>{projectContext.keywords}</span></div>
            </div>
          </div>

          <div>
            <h3 style={{ color: C.textPrimary, fontSize: 16, marginBottom: 12 }}>Suggested Content Directions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {aiSuggestions.map((suggestion, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedSuggestion(index)}
                  className={`${styles.suggestionCard} ${selectedSuggestion === index ? styles.suggestionCardActive : ''}`}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles.rightPanel}>
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ background: "rgba(255,255,255,0.03)", padding: "10px 16px", borderRadius: 8, color: C.textSecondary, fontSize: 13, marginBottom: 16 }}>
              Script for {projectContext.platform} Video - {projectContext.name}
            </div>
            
            <div style={{ display: "flex", gap: 24 }}>
              {["Script", "Hooks", "Captions", "Hashtags"].map(tab => (
                <div 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  style={{ 
                    color: activeTab === tab ? C.accent : C.textSecondary,
                    borderBottom: activeTab === tab ? `2px solid ${C.accent}` : "2px solid transparent",
                    paddingBottom: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s"
                  }}
                >
                  {tab}
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.chatArea} ${styles.mainContainer}`}>
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`${styles.messageRow} ${msg.role === 'ai' ? styles.messageAI : styles.messageUser}`}>
                {msg.role === 'ai' && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.bgSidebar, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Sparkles size={14} color={C.accent} />
                  </div>
                )}
                
                <div style={{ fontSize: 14, lineHeight: 1.6, marginTop: msg.role === 'ai' ? 4 : 0 }}>
                  {msg.content}
                </div>

                {msg.role === 'user' && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <User size={16} color={C.textDark} />
                  </div>
                )}
              </div>
            ))}
            {isGenerating && <div style={{color: C.accent, fontSize: 13}}>GrowthSync AI is typing...</div>}
          </div>

          <form onSubmit={handleSendMessage} className={styles.inputContainer}>
            <div className={styles.inputWrapper}>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask GrowthSync to modify or generate new content..." 
                className={styles.textInput}
                disabled={isGenerating}
              />
              <button type="submit" className={styles.sendBtn} disabled={isGenerating || !inputText.trim()}>
                {isGenerating ? "..." : "Send"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default ContentGenerator;