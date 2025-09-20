import { createSelector } from '@reduxjs/toolkit';

import type { TChatState } from '../types/types';

// interface State {
//   chatSlice: TChatState;
// }

export const selectAllMessages = (state) => state.chat.allMessages;
export const selectActiveConversation = (state) => state.chat.activeConversation

export const selectMessagesByConversationId = (conversationId: string) =>
  createSelector(selectAllMessages, (messages) => messages[conversationId] || []);
