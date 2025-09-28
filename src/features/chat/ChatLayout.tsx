import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './components/Sidebar/Sidebar';
import { useChat } from './hooks/useChat';
import { useSelector } from 'react-redux';
import { selectActiveConversation, selectAllMessages } from './store/selectors/selectors';

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  const {
    // messages,
    // conversations,
    // allMessages,
    // activeConversation,
    // text,
    // handleSend,
    // handleStartChat,
    // setActiveConversation,
    // setText,
  } = useChat();

  // const allMessages = useSelector(selectAllMessages)

  // console.log('allMessages', allMessages);

  const activeComversation = useSelector(selectActiveConversation)

  console.log('activeComversation', activeComversation);
  
  

  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}
