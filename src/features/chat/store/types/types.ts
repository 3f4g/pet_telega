export interface Message {
  id: string;
  userId: string;
  text: string;
  createdAt: any;
}

export type TChatState = {
  allMessages: Record<string, Message[]>;
  conversations: string[];
  activeConversation: string | null;
  activeChatMessages: Message[];
}
