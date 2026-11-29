import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ChatbotPage() {
  const { user } = useAuth();
  const [agents, setAgents] = useState([]);
  const [activeAgentId, setActiveAgentId] = useState('flight');
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Chat message histories
  const [messages, setMessages] = useState([
    {
      id: 'msg-init-1',
      sender: 'agent',
      agentId: 'flight',
      text: "Hello! ✈️ I'm your **Flight Assistant**.\n\nI can help you discover dream locations, craft custom day-by-day itineraries (like a 7-day Bali tropical getaway or romantic Santorini sunset cruise), recommend flight package deals, and suggest optimal travel seasons!\n\nWhere are you planning to fly or travel next?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        "Plan a 5-day budget trip under $1000",
        "Recommend a romantic getaway for 2",
        "What is included in the Bali package?",
        "Compare Tokyo vs Rome for cultural history"
      ]
    }
  ]);

  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    fetch('/api/chat/agents')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setAgents(data.agents);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleAgentSelect = (agentId) => {
    if (agentId === activeAgentId) return;
    setActiveAgentId(agentId);

    const isSupport = agentId === 'support' || agentId === 'marcus';
    const switchGreeting = isSupport
      ? "Greetings! 🛡️ I'm your **Support Assistant**.\n\nI can help you with reserving packages, issuing your boarding pass, explaining our **100% free 48-hour cancellation policy**, baggage allowances, payment methods, or applying discount promo codes like **`TRAVELGO10`**.\n\nHow can I help with your booking today?"
      : "Welcome back! ✈️ I'm your **Flight Assistant**, ready to design your ideal flight package or compare breathtaking destinations!";

    const suggestions = isSupport
      ? [
          "How do I reserve a trip on TravelGo?",
          "What is the cancellation & refund policy?",
          "Where can I find and print my ticket?",
          "Do you have a discount promo code?"
        ]
      : [
          "Recommend a romantic getaway for 2",
          "What is the best trip under $1000?",
          "Plan a 5-day adventure in Bali",
          "Which is better: Tokyo or Rome?"
        ];

    setMessages(prev => [
      ...prev,
      {
        id: `switch-${Date.now()}`,
        sender: 'agent',
        agentId,
        text: switchGreeting,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions
      }
    ]);
  };

  const handleSendMessage = async (customText) => {
    const text = (customText || inputMessage).trim();
    if (!text || isTyping) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': user?.email || ''
        },
        body: JSON.stringify({
          agentId: activeAgentId,
          message: text
        })
      });

      const data = await res.json();
      if (data.success) {
        setMessages(prev => [
          ...prev,
          {
            id: `ag-${Date.now()}`,
            sender: 'agent',
            agentId: activeAgentId,
            text: data.reply,
            suggestions: data.suggestions || [],
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        throw new Error(data.message);
      }
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'agent',
          agentId: activeAgentId,
          text: "I am temporarily offline. Please verify the backend server or try again in a few moments.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions: []
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const formatText = (text) => {
    return text.split('\n').map((line, idx) => {
      const bolded = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <span key={idx} className="d-block mb-1" dangerouslySetInnerHTML={{ __html: bolded || '&nbsp;' }} />
      );
    });
  };

  const activeAgentInfo = agents.find(a => a.id === activeAgentId) || {
    name: (activeAgentId === 'flight' || activeAgentId === 'aria') ? 'Flight Assistant' : 'Support Assistant',
    title: (activeAgentId === 'flight' || activeAgentId === 'aria') ? 'Trip & Flight Itinerary Specialist' : 'Customer Support & Booking Officer',
    badge: (activeAgentId === 'flight' || activeAgentId === 'aria') ? 'Flight & Travel' : 'Customer Support'
  };

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        {/* Title Header */}
        <div className="text-center max-w-700 mx-auto mb-4">
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 fw-bold mb-2">
            <i className="bi bi-chat-heart-fill me-1"></i> Member Concierge
          </span>
          <h1 className="fw-extrabold text-dark mb-1">TravelGo Concierge Desk</h1>
          <p className="text-muted small">
            Choose your preferred assistant for customized trip recommendations or booking assistance.
          </p>
        </div>

        <div className="row g-4">
          {/* Left Column: Specialist Switcher Cards & Bios */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h5 className="fw-bold text-dark mb-3">
                <i className="bi bi-person-lines-fill text-primary me-2"></i> Select Specialist
              </h5>

              {/* Specialist 1: Flight Assistant */}
              <div
                className={`p-3 rounded-4 border mb-3 cursor-pointer transition ${
                  (activeAgentId === 'flight' || activeAgentId === 'aria')
                    ? 'border-primary bg-primary bg-opacity-10 shadow-sm'
                    : 'bg-light hover-shadow'
                }`}
                style={{ cursor: 'pointer' }}
                onClick={() => handleAgentSelect('flight')}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="position-relative">
                    <img
                      src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=150&q=80"
                      alt="Flight Assistant"
                      className="rounded-circle"
                      style={{ width: '52px', height: '52px', objectFit: 'cover' }}
                    />
                    <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white" style={{ width: '12px', height: '12px' }}></span>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center justify-content-between">
                      <h6 className="fw-bold text-dark mb-0">Flight Assistant</h6>
                      <span className="badge bg-primary-subtle text-primary rounded-pill px-2 py-1 small">
                        Flights & Trips
                      </span>
                    </div>
                    <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Trip & Flight Specialist</small>
                  </div>
                </div>
                <p className="small text-muted mt-2 mb-0" style={{ fontSize: '0.8rem' }}>
                  Best for: Custom itineraries, flight package deals, budget trips under $1000, and packing advice.
                </p>
              </div>

              {/* Specialist 2: Support Assistant */}
              <div
                className={`p-3 rounded-4 border cursor-pointer transition ${
                  (activeAgentId === 'support' || activeAgentId === 'marcus')
                    ? 'border-primary bg-primary bg-opacity-10 shadow-sm'
                    : 'bg-light hover-shadow'
                }`}
                style={{ cursor: 'pointer' }}
                onClick={() => handleAgentSelect('support')}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="position-relative">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
                      alt="Support Assistant"
                      className="rounded-circle"
                      style={{ width: '52px', height: '52px', objectFit: 'cover' }}
                    />
                    <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white" style={{ width: '12px', height: '12px' }}></span>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center justify-content-between">
                      <h6 className="fw-bold text-dark mb-0">Support Assistant</h6>
                      <span className="badge bg-success-subtle text-success rounded-pill px-2 py-1 small">
                        Support
                      </span>
                    </div>
                    <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Booking & Policy Officer</small>
                  </div>
                </div>
                <p className="small text-muted mt-2 mb-0" style={{ fontSize: '0.8rem' }}>
                  Best for: Reservation assistance, boarding pass printing, 48-hr refunds, luggage rules & promo codes.
                </p>
              </div>
            </div>

            {/* Quick Tips Box */}
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h6 className="fw-bold text-dark mb-2">
                <i className="bi bi-lightbulb-fill text-warning me-1"></i> Pro Tip
              </h6>
              <p className="small text-muted mb-2">
                Ask the <strong>Support Assistant</strong> for the active discount code <strong>`TRAVELGO10`</strong> to save 10% on your next booking!
              </p>
              <div className="border-top pt-2">
                <small className="text-muted d-block">
                  <i className="bi bi-shield-check text-success me-1"></i> 24/7 dedicated member service
                </small>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Chat Interface */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white d-flex flex-column" style={{ height: '700px' }}>
              {/* Agent Active Banner */}
              <div className="p-3 bg-white border-bottom d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <div className="position-relative">
                    <img
                      src={
                        (activeAgentId === 'flight' || activeAgentId === 'aria')
                          ? 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=150&q=80'
                          : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
                      }
                      alt="Active Assistant"
                      className="rounded-circle shadow-sm"
                      style={{ width: '42px', height: '42px', objectFit: 'cover' }}
                    />
                    <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white" style={{ width: '10px', height: '10px' }}></span>
                  </div>
                  <div>
                    <div className="d-flex align-items-center gap-2">
                      <h6 className="fw-bold mb-0 text-dark">{activeAgentInfo.name}</h6>
                      <span className="badge bg-light text-muted border rounded-pill small" style={{ fontSize: '0.7rem' }}>
                        {activeAgentInfo.badge}
                      </span>
                    </div>
                    <small className="text-muted" style={{ fontSize: '0.8rem' }}>{activeAgentInfo.title}</small>
                  </div>
                </div>

                <button
                  className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                  onClick={() => handleAgentSelect((activeAgentId === 'flight' || activeAgentId === 'aria') ? 'support' : 'flight')}
                >
                  <i className="bi bi-arrow-repeat me-1"></i> Switch to {(activeAgentId === 'flight' || activeAgentId === 'aria') ? 'Support Assistant' : 'Flight Assistant'}
                </button>
              </div>

              {/* Messages Stream */}
              <div ref={chatContainerRef} className="flex-grow-1 p-4 overflow-y-auto d-flex flex-column gap-3 bg-light">
                {messages.map((msg) => {
                  const isFlight = msg.agentId === 'flight' || msg.agentId === 'aria';
                  return (
                    <div
                      key={msg.id}
                      className={`d-flex flex-column ${msg.sender === 'user' ? 'align-items-end' : 'align-items-start'}`}
                    >
                      {msg.sender === 'agent' && (
                        <div className="d-flex align-items-center gap-2 mb-1 ms-1">
                          <span className={`badge rounded-pill ${
                            isFlight ? 'bg-primary-subtle text-primary' : 'bg-success-subtle text-success'
                          } px-2 py-0`}>
                            {isFlight ? '✈️ Flight Assistant' : '🛡️ Support Assistant'}
                          </span>
                          <small className="text-muted" style={{ fontSize: '0.75rem' }}>{msg.time}</small>
                        </div>
                      )}

                      <div className={msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-agent shadow-sm'} style={{ maxWidth: '85%' }}>
                        {formatText(msg.text)}
                      </div>

                      {/* Suggestions Chips */}
                      {msg.suggestions && msg.suggestions.length > 0 && (
                        <div className="d-flex flex-wrap gap-2 mt-2">
                          {msg.suggestions.map((sug, i) => (
                            <button
                              key={i}
                              className="btn btn-white bg-white btn-sm rounded-pill px-3 py-1 border shadow-xs text-start small"
                              onClick={() => handleSendMessage(sug)}
                            >
                              <i className="bi bi-arrow-right-circle-fill text-primary me-1"></i> {sug}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="d-flex align-items-center gap-2 text-muted small p-2">
                    <div className="spinner-grow spinner-grow-sm text-primary" role="status"></div>
                    <span>
                      {(activeAgentId === 'flight' || activeAgentId === 'aria')
                        ? 'Flight Assistant is checking itineraries...'
                        : 'Support Assistant is preparing response...'}
                    </span>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="p-3 bg-white border-top">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="d-flex gap-2"
                >
                  <input
                    type="text"
                    className="form-control rounded-pill px-4 py-2"
                    placeholder={
                      (activeAgentId === 'flight' || activeAgentId === 'aria')
                        ? 'Ask Flight Assistant: "Plan Bali trip...", "Best flight season for Tokyo..."'
                        : 'Ask Support Assistant: "Cancellation policy", "Where is my ticket?", "Luggage rules..."'
                    }
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm d-flex align-items-center gap-2"
                    disabled={isTyping || !inputMessage.trim()}
                  >
                    <span>Send</span>
                    <i className="bi bi-send-fill"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

