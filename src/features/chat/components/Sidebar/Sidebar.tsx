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
import { useSelector } from 'react-redux';
// import { selectAllComversations } from '../../store/selectors/selectors';
import { selectAllConversations } from '../../store/selectors/selectors';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@/app/providers/store/store';
import { setActiveConversation } from '../../store/slices/chatSlice';

export function AppSidebar() {
  const dispatch = useDispatch<AppDispatch>();

  const conversations = useSelector(selectAllConversations);

  const handleChatClick = useCallback((chatId: string) => {

    console.log('chatId', chatId);
    
    dispatch(setActiveConversation(chatId));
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
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <UserProfile />
      </SidebarFooter>
    </Sidebar>
  );
}
