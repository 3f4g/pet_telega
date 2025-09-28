// import { createSelector } from '@reduxjs/toolkit';

// import type { TChatState } from '../types/types';


// // interface State {
// //   chatSlice: TChatState;
// // }

// export const selectAllMessages = (state) => state.chat.allMessages;
// export const selectActiveConversation = (state) => state.chat.activeConversation
// export const selectAllConversations = (state) => state.chat.conversations;

// export const selectMessagesByConversationId = (conversationId: string) =>
//   createSelector(selectAllMessages, (messages) => messages[conversationId] || []);



import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/providers/store/store';

export const selectAllMessages = (state: RootState) => state.chat.allMessages;
export const selectActiveConversation = (state: RootState) => state.chat.activeConversation;
export const selectAllConversations = (state: RootState) => state.chat.conversations;

export const selectMessagesByConversationId = (conversationId: string) =>
  createSelector(
    (state: RootState) => state.chat.allMessages,
    (messages) => messages[conversationId] || []
  );