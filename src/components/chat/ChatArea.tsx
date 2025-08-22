import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MessageSquare, AlertCircle } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';
import { useMessages } from '../../hooks/useMessages';

export const ChatArea: React.FC = () => {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { messages, loading, error, sendingToBot, sendMessage } = useMessages(chatId || '');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, sendingToBot]);

  const handleSendMessage = async (content: string) => {
    console.log("Sending message:", content);
    try {
      if(!content) return;
      await sendMessage(content);
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };


  if (!chatId) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950">
        <div className="text-center max-w-md mx-auto p-8">
          <MessageSquare className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-2">
            Welcome to Chat
          </h2>
          <p className="text-gray-400 mb-6">
            Select a chat from the sidebar or create a new one to start the conversation.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950">
        <div className="text-center max-w-md mx-auto p-8">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-400 mb-6">
            {error.message || 'Failed to load messages'}
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-950">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-400">Loading messages...</div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <MessageSquare className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Start the conversation
              </h3>
              <p className="text-gray-400">
                Send your first message to begin chatting with the AI assistant.
              </p>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <AnimatePresence>
              {messages.map((message) =>
                message.content ? (
                  <MessageBubble key={message.id} message={message} />
                ) : null
              )}
              {sendingToBot && <TypingIndicator />}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Message Input */}
      <MessageInput
        onSendMessage={handleSendMessage}
        loading={sendingToBot}
        disabled={loading || sendingToBot}
      />
    </div>
  );
};