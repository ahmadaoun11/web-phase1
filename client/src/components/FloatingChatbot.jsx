import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

export default function FloatingChatbot() {
  const { user, isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState('flight'); // 'flight' or 'support'

  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'agent',
      agentId: 'flight',
      text: "Hi there! ✈️ I'm your TravelGo Flight Assistant. Whether you are looking for vacation packages to Bali, flight deals to Paris, or alpine trips in Switzerland, ask me anything!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: ["Recommend a beach trip", "What is the best trip under $1000?", "Plan a Bali package", "Switch to Support Assistant"]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Only render inside the account when user is logged in
  if (!isAuthenticated) return null;

  // When agent is switched, add a greeting if switching for the first time
  const handleSwitchAgent = (agentKey) => {
    if (agentKey === selectedAgent) return;
    setSelectedAgent(agentKey);

    const isSupport = agentKey === 'support' || agentKey === 'marcus';
    const greetingText = isSupport
      ? "Hello! 🛡️ I'm your Support Assistant. I can help you with reservations, tickets, baggage rules, payment options, and 48-hr cancellation policies. How can I assist you today?"
      : "Hi! ✈️ I'm your Flight Assistant. Back to explore dream flight packages, food recommendations, and custom itineraries. Where to next?";

    const defaultSuggestions = isSupport
      ? ["How do I reserve a trip?", "What is the cancellation policy?", "Where is my ticket?", "Do you have a promo code?"]
      : ["Recommend trips under $1000", "Top romantic spots", "Best time to visit Tokyo", "Compare Bali and Santorini"];

    setMessages(prev => [
      ...prev,
      {
        id: `switch-${Date.now()}`,
        sender: 'agent',
        agentId: agentKey,
        text: greetingText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: defaultSuggestions
      }
    ]);
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': user?.email || ''
        },
        body: JSON.stringify({
          agentId: selectedAgent,
          message: text
        })
      });

      const data = await res.json();
      if (data.success) {
        setMessages(prev => [
          ...prev,
          {
            id: `agent-${Date.now()}`,
            sender: 'agent',
            agentId: selectedAgent,
            text: data.reply,
            suggestions: data.suggestions || [],
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        throw new Error(data.message || 'Error communicating with assistant');
      }
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'agent',
          agentId: selectedAgent,
          text: "I'm having a little trouble connecting right now, but feel free to ask again or browse our packages directly!",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatText = (text) => {
    // Basic formatting for markdown bold, bullet points
    return text.split('\n').map((line, idx) => {
      // Bold replace
      const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <span key={idx} className="d-block mb-1" dangerouslySetInnerHTML={{ __html: formattedLine || '&nbsp;' }} />
      );
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        className="floating-chat-trigger shadow-lg d-flex align-items-center justify-content-center text-white"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Travel Assistant"
        title="TravelGo Concierge"
      >
        {isOpen ? <i className="bi bi-x-lg fs-4"></i> : <i className="bi bi-chat-dots-fill fs-3"></i>}
      </button>

      {/* Floating Chat Window */}
      {isOpen && (
        <div className="floating-chat-box">
          {/* Header */}
          <div className="bg-primary text-white p-3 border-bottom shadow-sm">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div className="d-flex align-items-center gap-2">
                <span className="badge bg-white text-primary rounded-pill px-2 py-1 fw-bold">
                  <i className="bi bi-chat-dots-fill me-1"></i> Travel Concierge
                </span>
                <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill">
                  Online
                </span>
              </div>
              <button
                className="btn btn-sm btn-link text-white p-0 text-decoration-none"
                onClick={() => setIsOpen(false)}
              >
                <i className="bi bi-dash-lg fs-5"></i>
              </button>
            </div>

            {/* Specialist Switcher */}
            <div className="bg-dark bg-opacity-25 p-1 rounded-pill d-flex align-items-center justify-content-between mt-2">
              <button
                className={`btn btn-sm rounded-pill flex-fill text-truncate py-1 ${
                  (selectedAgent === 'flight' || selectedAgent === 'aria') ? 'btn-light fw-bold text-primary shadow-sm' : 'text-white border-0'
                }`}
                onClick={() => handleSwitchAgent('flight')}
              >
                <i className="bi bi-airplane-fill me-1 text-primary"></i> Flight Assistant
              </button>
              <button
                className={`btn btn-sm rounded-pill flex-fill text-truncate py-1 ${
                  (selectedAgent === 'support' || selectedAgent === 'marcus') ? 'btn-light fw-bold text-primary shadow-sm' : 'text-white border-0'
                }`}
                onClick={() => handleSwitchAgent('support')}
              >
                <i className="bi bi-shield-check me-1 text-success"></i> Support Assistant
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={chatContainerRef} className="flex-grow-1 p-3 overflow-y-auto d-flex flex-column gap-3 bg-light">
            {messages.map((msg) => {
              const isFlight = msg.agentId === 'flight' || msg.agentId === 'aria';
              return (
                <div
                  key={msg.id}
                  className={`d-flex flex-column ${msg.sender === 'user' ? 'align-items-end' : 'align-items-start'}`}
                >
                  {msg.sender === 'agent' && (
                    <div className="d-flex align-items-center gap-1 mb-1 ms-1">
                      <span className={`badge rounded-pill ${isFlight ? 'bg-primary-subtle text-primary' : 'bg-success-subtle text-success'} px-2 py-0`}>
                        {isFlight ? '✈️ Flight Assistant' : '🛡️ Support Assistant'}
                      </span>
                      <small className="text-muted" style={{ fontSize: '0.7rem' }}>{msg.time}</small>
                    </div>
                  )}

                  <div className={msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-agent'}>
                    {formatText(msg.text)}
                  </div>

                  {/* Suggestions Chips */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {msg.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          className="btn btn-outline-secondary btn-sm bg-white rounded-pill px-2 py-1 text-start"
                          style={{ fontSize: '0.75rem' }}
                          onClick={() => handleSendMessage(sug)}
                        >
                          <i className="bi bi-arrow-right-short text-primary"></i> {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="d-flex align-items-center gap-2 text-muted small p-2">
                <div className="spinner-grow spinner-grow-sm text-primary" role="status"></div>
                <span>
                  {(selectedAgent === 'flight' || selectedAgent === 'aria')
                    ? 'Flight Assistant is checking...'
                    : 'Support Assistant is writing...'}
                </span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-2 bg-white border-top">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="d-flex gap-2"
            >
              <input
                type="text"
                className="form-control form-control-sm rounded-pill px-3"
                placeholder={
                  (selectedAgent === 'flight' || selectedAgent === 'aria')
                    ? 'Ask Flight Assistant: "Bali packages..."'
                    : 'Ask Support Assistant: "Cancellation, tickets..."'
                }
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm rounded-circle px-2 py-1 d-flex align-items-center justify-content-center"
                style={{ width: '36px', height: '36px' }}
                disabled={isLoading || !inputValue.trim()}
              >
                <i className="bi bi-send-fill text-white"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

