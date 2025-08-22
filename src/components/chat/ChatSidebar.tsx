import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, MessageSquare, Trash2, LogOut, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSignOut } from '@nhost/react';
import { useChats } from '../../hooks/useChats';
import { useAuth } from '../../hooks/useAuth';
import { format, isToday, isYesterday } from 'date-fns';

export const ChatSidebar: React.FC = () => {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { signOut } = useSignOut();
  const { user } = useAuth();
  const { chats, loading, creating, createChat, deleteChat } = useChats();
  const [deletingChatId, setDeletingChatId] = useState<string | null>(null);

  const handleCreateChat = async () => {
    try {
      const newChat = await createChat('New Conversation');
      console.log("Created new chat:", newChat);
      if (newChat) {
        console.log(newChat);
        navigate(`/chat/${newChat.id}`);
      }
    } catch (error) {
      console.error('Failed to create chat:', error);
    }
  };

  const handleDeleteChat = async (id: string) => {
    try {
      setDeletingChatId(id);
      await deleteChat(id);
      if (chatId === id) {
        navigate('/');
      }
    } catch (error) {
      console.error('Failed to delete chat:', error);
    } finally {
      setDeletingChatId(null);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    console.log(date);
    return format(date, 'yyyy-dd');
  };

  const getPreviewText = (chat: any) => {
    if (chat.messages && chat.messages.length > 0) {
      const lastMessage = chat.messages[0];
      return lastMessage.content.length > 50 
        ? `${lastMessage.content.substring(0, 50)}...` 
        : lastMessage.content;
    }
    return 'No messages yet';
  };

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-700 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Chats</h2>
          <button
            onClick={handleSignOut}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
        
        <button
          onClick={handleCreateChat}
          disabled={creating}
          className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {creating ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Plus className="w-5 h-5" />
          )}
          New Chat
        </button>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">
              {user?.email || 'User'}
            </p>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading chats...</span>
            </div>
          </div>
        ) : chats.length === 0 ? (
          <div className="p-4 text-center text-gray-400">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No chats yet</p>
            <p className="text-sm">Create your first chat to get started</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            <AnimatePresence>
              {chats.map((chat) => (
                <motion.div
                  key={chat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className={`group relative p-3 rounded-lg cursor-pointer transition-colors ${
                    chatId === chat.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                  onClick={() => navigate(`/chat/${chat.id}`)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate mb-1">
                        {chat.title}
                      </h3>
                      <p className="text-sm opacity-70 truncate">
                        {getPreviewText(chat)}
                      </p>
                      <p className="text-xs opacity-50 mt-1">
                        {formatDate(chat.created_at)}
                      </p>
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteChat(chat.id);
                      }}
                      disabled={deletingChatId === chat.id}
                      className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                        chatId === chat.id
                          ? 'text-white hover:bg-blue-700'
                          : 'text-gray-400 hover:text-red-400 hover:bg-gray-700'
                      }`}
                    >
                      {deletingChatId === chat.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};