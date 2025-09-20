import { cn } from '@/shared/lib/utils';
import { memo } from 'react';

import { SidebarMenuButton } from './sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSelector } from 'react-redux';
import { selectUser } from '@/features/auth/model/selectors';

function UserProfile({ className, ...props }: React.ComponentProps<'div'>) {
  const user = useSelector(selectUser);
  
  if (!user) return null;

  return (
    <SidebarMenuButton
      size="lg"
      className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
    >
      <Avatar className="h-8 w-8 rounded-lg">
        <AvatarImage src={user.imageUrl} alt={user.displayName} />
        <AvatarFallback className="rounded-lg">CN</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">{user.displayName}</span>
        <span className="truncate text-xs">{user.email}</span>
      </div>
    </SidebarMenuButton>
  );
}

export default memo(UserProfile);