'use client';

import { MessageSquare, X, Send } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Welcome to Ascend! How can we help you today?', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate a new message arriving after 5 seconds
    const timer = setTimeout(() => {
      if (!isOpen) {
        setUnreadCount((prev) => prev + 1);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  const handleToggle = () => {
    if (!isOpen) {
      setUnreadCount(0);
    }
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user'
    };

    setMessages(prev => [...prev, newMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      setIsTyping(false);
      
      const lowerInput = currentInput.toLowerCase();
      const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
      let responseText = "";
      
      const variations = (options: string[]) => options[Math.floor(Math.random() * options.length)];

      if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey') || lowerInput.includes('greetings')) {
        responseText = isLoggedIn 
          ? variations([
              "Hello! It's great to have you back at Ascend. How can I help you find your next tech upgrade today?",
              "Hi there! Ready to explore the latest gadgets? I'm here to help.",
              "Greetings! What can I do for you today?"
            ])
          : variations([
              "Hi there! Welcome to Ascend. I noticed you haven't signed up yet. Creating an account unlocks exclusive deals! Would you like to know more?",
              "Hello! Welcome to the best place for tech. Sign up to get started with exclusive offers.",
              "Hey! Glad you're here. Let me know if you need help navigating our store."
            ]);
      } else if (lowerInput.includes('signup') || lowerInput.includes('register') || lowerInput.includes('account') || lowerInput.includes('login') || lowerInput.includes('sign in')) {
        responseText = "You can easily sign up or log in by clicking the buttons in the top right corner. An account lets you track orders and save your wishlist!";
      } else if (lowerInput.includes('shipping') || lowerInput.includes('delivery') || lowerInput.includes('track') || lowerInput.includes('ship')) {
        responseText = "We offer fast, reliable shipping worldwide! Plus, it's free for orders over $100. You can track your order status in the 'My Orders' section.";
      } else if (lowerInput.includes('return') || lowerInput.includes('refund') || lowerInput.includes('exchange')) {
        responseText = "We have a 30-day money-back guarantee on all products. If you're not satisfied, you can return it for a full refund. Check our policy page for details.";
      } else if (lowerInput.includes('payment') || lowerInput.includes('pay') || lowerInput.includes('card')) {
        responseText = "We accept all major credit cards, PayPal, and secure online payment methods. Your transaction security is our top priority.";
      } else if (lowerInput.includes('phone') || lowerInput.includes('mobile') || lowerInput.includes('iphone') || lowerInput.includes('samsung') || lowerInput.includes('android') || lowerInput.includes('smartphone') || lowerInput.includes('pixel') || lowerInput.includes('xiaomi')) {
         if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('much')) {
             responseText = "Our phone prices are very competitive! iPhones start around $799 and Androids vary. Check the 'Cell Phones' category for the latest pricing.";
        } else if (lowerInput.includes('latest') || lowerInput.includes('new')) {
             responseText = "We just got the new iPhone 16 series and the Samsung S25 Ultra! They are top of the line.";
        } else if (lowerInput.includes('best')) {
             responseText = "The iPhone 16 Pro Max and Samsung S25 Ultra are our top-rated phones currently. It depends on whether you prefer iOS or Android!";
        } else {
             responseText = "Looking for a new phone? We have the latest iPhones, Samsungs, and other top Android devices. Check out our 'Cell Phones' category for the best deals!";
        }
      } else if (lowerInput.includes('laptop') || lowerInput.includes('computer') || lowerInput.includes('macbook') || lowerInput.includes('pc') || lowerInput.includes('desktop')) {
        responseText = "Whether for gaming, work, or creativity, we have powerful laptops and PCs. Our 'Laptops & Computers' section has everything from MacBooks to custom gaming rigs.";
      } else if (lowerInput.includes('watch') || lowerInput.includes('smartwatch') || lowerInput.includes('wearable')) {
        responseText = "Stay connected and healthy with our range of smartwatches. We stock Apple Watch, Samsung Galaxy Watch, and more in our 'Gadgets' section.";
      } else if (lowerInput.includes('audio') || lowerInput.includes('headphone') || lowerInput.includes('speaker') || lowerInput.includes('earbud') || lowerInput.includes('sound')) {
        responseText = "Experience premium sound with our collection of headphones and speakers. Brands like Sony, Bose, and JBL are available in 'Audios & Cameras'.";
      } else if (lowerInput.includes('game') || lowerInput.includes('gaming') || lowerInput.includes('console') || lowerInput.includes('ps5') || lowerInput.includes('xbox') || lowerInput.includes('nintendo')) {
        responseText = "Level up your game! We have the latest consoles, accessories, and high-performance hardware in our 'Gaming' category.";
      } else if (lowerInput.includes('camera') || lowerInput.includes('photo') || lowerInput.includes('dslr') || lowerInput.includes('lens')) {
        responseText = "Capture the moment with our professional cameras and accessories. Explore our 'Audios & Cameras' section for DSLRs and more.";
      } else if (lowerInput.includes('tablet') || lowerInput.includes('ipad') || lowerInput.includes('tab')) {
        responseText = "Tablets are perfect for work and play on the go. We have the latest iPads and Android tablets available.";
      } else if (lowerInput.includes('product') || lowerInput.includes('buy') || lowerInput.includes('shop') || lowerInput.includes('store') || lowerInput.includes('item')) {
        responseText = "We have a curated selection of the best tech, from gaming rigs to smart home devices. Is there a specific category you're interested in?";
      } else if (lowerInput.includes('ascend') || lowerInput.includes('about') || lowerInput.includes('company')) {
        responseText = "Ascend is your premier destination for technology. We believe tech should elevate your life, providing quality products with an unmatched shopping experience.";
      } else if (lowerInput.includes('contact') || lowerInput.includes('support') || lowerInput.includes('help') || lowerInput.includes('agent')) {
        responseText = "Our support team is here for you 24/7. You can reach us via this chat, email at info@ascendshop.com, or call us at +1 70992.";
      } else if (lowerInput.includes('thank')) {
        responseText = variations([
            "You're very welcome! I'm here if you need anything else. Enjoy exploring Ascend!",
            "No problem at all! Happy shopping!",
            "Anytime! Let me know if you have more questions."
        ]);
      } else if (lowerInput.includes('bye') || lowerInput.includes('goodbye') || lowerInput.includes('see you')) {
         responseText = "Goodbye! Have a wonderful day and come back soon!";
      } else {
        responseText = variations([
            "That sounds interesting! We're constantly updating our inventory with the latest gadgets. Feel free to browse our categories or ask about specific items.",
            "I see! By the way, signing up is a great way to keep track of your favorite items and get personalized recommendations. Let me know if you have any other questions about Ascend!",
            "I'm not sure I understood that completely, but I can help you with products, shipping, or your account. What would you like to know?",
            "Could you rephrase that? I'm an expert on all things Ascend, from the latest phones to our return policy."
        ]);
      }

      setMessages(prev => [...prev, {
        id: Date.now(),
        text: responseText,
        sender: 'bot'
      }]);
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden">
      {/* Chat Window (if open) */}
      {isOpen && (
        <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col mb-4">
          <div className="bg-gray-900 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <h3 className="font-bold">Live Chat</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-red-600 text-white rounded-br-none' 
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-xl rounded-bl-none flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..." 
              className="flex-1 text-sm border rounded-lg p-2 focus:ring-red-500 focus:border-red-500 outline-none" 
            />
            <button type="submit" className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={handleToggle}
        className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition-all transform hover:scale-110 relative"
        aria-label="Open live chat"
      >
        <MessageSquare className="w-8 h-8" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}