import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './components/Sidebar/Sidebar';
import { useChat } from './hooks/useChat';
import { useSelector } from 'react-redux';

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  useChat();

  return (
    <SidebarProvider>
      <AppSidebar />
      {/* <> */}
      <SidebarTrigger />
      {children}
      {/* </> */}
    </SidebarProvider>
  );
}
