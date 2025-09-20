import { Input } from '@/components/ui/input';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from '@/components/ui/sidebar';
import UserProfile from '@/components/ui/user-profile';
import { useChat } from '../../hooks/useChat';
import { ChatCard } from '../ChatCard/ChatCard';
import { useCallback } from 'react';

export function AppSidebar() {
  const {
    messages,
    conversations,
    allMessages,
    activeConversation,
    text,
    // handleSend,
    handleStartChat,
    setActiveConversation,
    setText,
  } = useChat();

  // console.log('mess', allMessages);

  const handleChatClick = useCallback((chatId: string) => {
    setActiveConversation(chatId);
  }, []);

  return (
    <Sidebar>
      <SidebarHeader>
        {/* <div className='flex h-14 border-1 mb-1.5 bg-amber-900'>HEADER</div> */}
        <Input placeholder="Search..." />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {conversations.map((conversation) => (
            <ChatCard
              handleChatClick={() => handleChatClick(conversation)}
              conversationId={conversation}
            />
          ))}

          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
          <div className="flex h-14 border-1 mb-1.5 bg-amber-300">wefewf</div>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <UserProfile />
      </SidebarFooter>
    </Sidebar>
  );
}
