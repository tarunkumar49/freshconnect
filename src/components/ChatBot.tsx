import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send, X } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your AI farming assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = { id: Date.now(), text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    
    // Simple AI responses
    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, isBot: true }]);
    }, 1000);
    
    setInput('');
  };

  const getBotResponse = (message: string) => {
    const lower = message.toLowerCase();
    if (lower.includes('price') || lower.includes('market')) {
      return "Current market prices are good for tomatoes (₹25/kg) and onions (₹30/kg). Consider harvesting soon!";
    }
    if (lower.includes('weather')) {
      return "Weather looks favorable this week. Good time for planting or harvesting.";
    }
    if (lower.includes('crop') || lower.includes('plant')) {
      return "Based on your location, I recommend planting seasonal vegetables. What crop are you interested in?";
    }
    return "I can help with market prices, weather updates, crop recommendations, and farming tips. What would you like to know?";
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 rounded-full w-12 h-12 p-0"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {isOpen && (
        <Card className="fixed bottom-20 right-4 w-80 h-96 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <CardTitle className="text-sm">AI Farm Assistant</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-4 pt-0">
            <div className="flex-1 overflow-y-auto space-y-2 mb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`p-2 rounded text-sm ${
                  msg.isBot ? 'bg-muted' : 'bg-primary text-primary-foreground ml-8'
                }`}>
                  {msg.text}
                </div>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button size="sm" onClick={handleSend}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default ChatBot;