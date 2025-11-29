import React, { useState } from 'react';
import { askCurator } from '../services/geminiService';
import { Send, Sparkles } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Greetings. I am the AI Curator. Ask me anything about art history or our collection.' }
  ]);
  const [isThinking, setIsThinking] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you. Your message has been dispatched to our administration.");
    setFormState({ name: '', email: '', message: '' });
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setIsThinking(true);

    const answer = await askCurator(userMsg);
    
    setChatHistory(prev => [...prev, { role: 'ai', text: answer }]);
    setIsThinking(false);
  };

  return (
    <div className="pt-24 px-4 pb-12 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Standard Contact Form */}
        <div className="animate-slide-up border border-white/10 p-10 hover:border-gallery-gold/30 transition-colors duration-500">
          <h1 className="text-4xl font-serif text-white mb-6 uppercase tracking-widest">Contact</h1>
          <p className="text-white/50 mb-12 font-light text-sm uppercase tracking-wider">For acquisitions, memberships, or general inquiries.</p>
          
          <form onSubmit={handleFormSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="block text-xs text-gallery-gold font-bold uppercase tracking-widest">Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-transparent border-b border-white/30 p-2 text-white focus:border-gallery-gold outline-none transition-all placeholder-white/20"
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
                placeholder="YOUR NAME"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs text-gallery-gold font-bold uppercase tracking-widest">Email</label>
              <input 
                type="email" 
                required
                className="w-full bg-transparent border-b border-white/30 p-2 text-white focus:border-gallery-gold outline-none transition-all placeholder-white/20"
                value={formState.email}
                onChange={e => setFormState({...formState, email: e.target.value})}
                placeholder="EMAIL ADDRESS"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs text-gallery-gold font-bold uppercase tracking-widest">Message</label>
              <textarea 
                rows={4}
                required
                className="w-full bg-transparent border-b border-white/30 p-2 text-white focus:border-gallery-gold outline-none transition-all placeholder-white/20"
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                placeholder="YOUR INQUIRY"
              />
            </div>
            <button className="bg-gallery-gold hover:bg-gallery-gold-light text-black font-bold py-4 px-10 transition-all w-full uppercase tracking-[0.2em] text-xs shadow-lg hover:shadow-gallery-gold/20">
              Send Message
            </button>
          </form>
        </div>

        {/* AI Curator Section */}
        <div className="flex flex-col h-[650px] border border-white/10 animate-slide-up shadow-2xl overflow-hidden bg-[#0a0a0a]" style={{animationDelay: '0.2s'}}>
          <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-black">
            <div className="bg-gallery-gold text-black p-2 rounded-sm">
               <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-xl font-serif text-white uppercase tracking-widest">AI Curator</h2>
              <p className="text-[10px] text-gallery-gold font-bold tracking-[0.3em] uppercase">Powered by Gemini</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-black scrollbar-hide">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 ${
                  msg.role === 'user' 
                    ? 'bg-gallery-gold text-black' 
                    : 'bg-[#111] text-white border border-white/10'
                }`}>
                  <p className="text-sm leading-relaxed font-light">{msg.text}</p>
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-[#111] border border-gallery-gold/30 p-4 text-xs text-gallery-gold uppercase tracking-widest">
                  Consulting archives...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleChatSubmit} className="p-6 border-t border-white/10 bg-black">
            <div className="flex gap-4">
              <input 
                type="text" 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="ASK A QUESTION..."
                className="flex-1 bg-transparent border-b border-white/30 px-2 py-2 text-white focus:outline-none focus:border-gallery-gold placeholder-white/30 text-sm tracking-wide transition-colors"
              />
              <button 
                type="submit"
                disabled={isThinking || !chatInput}
                className="bg-white text-black p-3 hover:bg-gallery-gold disabled:opacity-50 transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;