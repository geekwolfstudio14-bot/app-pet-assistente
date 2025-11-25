"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Mic, MicOff, Play, Pause, RotateCcw, Send } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const sampleConversation = [
  { text: "Hello! How are you today?", isUser: false },
  { text: "I'm doing great, thank you! How about you?", isUser: true },
  { text: "I'm wonderful! What did you do this weekend?", isUser: false },
  { text: "I went to the park and read a book. It was relaxing.", isUser: true },
];

export default function ConversationPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(
    sampleConversation.map((msg, index) => ({
      id: index.toString(),
      text: msg.text,
      isUser: msg.isUser,
      timestamp: new Date()
    }))
  );
  const [newMessage, setNewMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        text: newMessage,
        isUser: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, message]);
      setNewMessage('');

      // Simulate AI response
      setTimeout(() => {
        const responses = [
          "That's interesting! Tell me more.",
          "I understand. How did that make you feel?",
          "Great! What happened next?",
          "I see. That's a good point."
        ];
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: responses[Math.floor(Math.random() * responses.length)],
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
      }, 1000);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In a real app, this would start/stop voice recording
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would play back recorded audio
  };

  const resetConversation = () => {
    setMessages(sampleConversation.map((msg, index) => ({
      id: index.toString(),
      text: msg.text,
      isUser: msg.isUser,
      timestamp: new Date()
    })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Revisão de Conversação</h1>
          </div>
          <button
            onClick={resetConversation}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title="Reiniciar conversa"
          >
            <RotateCcw className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Conversation Area */}
        <div className="bg-white rounded-3xl shadow-2xl border border-green-100 mb-6">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Prática de Conversação
            </h2>
            <p className="text-gray-600">
              Converse com o assistente para praticar suas habilidades de fala
            </p>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.isUser
                      ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.isUser ? 'text-green-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Voice Controls */}
          <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-3xl">
            <div className="flex items-center justify-center gap-4 mb-4">
              <button
                onClick={toggleRecording}
                className={`p-4 rounded-full transition-all ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-blue-500 hover:bg-blue-600'
                } text-white shadow-lg`}
              >
                {isRecording ? (
                  <MicOff className="w-6 h-6" />
                ) : (
                  <Mic className="w-6 h-6" />
                )}
              </button>

              <button
                onClick={togglePlayback}
                disabled={!isRecording}
                className={`p-4 rounded-full transition-all ${
                  isPlaying
                    ? 'bg-green-500 hover:bg-green-600'
                    : 'bg-gray-400 hover:bg-gray-500'
                } text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </button>
            </div>

            {isRecording && (
              <div className="text-center mb-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                  <div className="animate-pulse w-2 h-2 bg-red-500 rounded-full"></div>
                  Gravando...
                </div>
              </div>
            )}

            {/* Text Input */}
            <div className="flex gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none transition-colors"
              />
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Enviar
              </button>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">
            💡 Dicas para Melhorar
          </h3>
          <ul className="space-y-2 text-sm text-blue-700">
            <li>• Pratique a pronúncia das palavras difíceis</li>
            <li>• Use expressões idiomáticas do dia a dia</li>
            <li>• Foque na entonação e ritmo da fala</li>
            <li>• Não tenha medo de cometer erros - é parte do aprendizado!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}