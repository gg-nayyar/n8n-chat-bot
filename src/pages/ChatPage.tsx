import { ChatSidebar } from '../components/chat/ChatSidebar';
import { ChatArea } from '../components/chat/ChatArea';

export const ChatPage: React.FC = () => {
  return (
    <div className="h-screen flex bg-gray-900">
      <ChatSidebar />
      <ChatArea />
    </div>
  );
};