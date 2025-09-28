import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { TChatState, Message } from '../types/types';

const initialState: TChatState = {
  allMessages: {},
  conversations: [],
  activeConversation: null,
  activeChatMessages: [],
};

const chatSlice = createSlice({
  name: 'chatSlice',
  initialState: initialState,
  reducers: {
    appendNewMessage: (state: TChatState, action: PayloadAction<Record<string, Message[]>>) => {
      for (const convId in action.payload) {
        const incoming = action.payload[convId];
        const existing = state.allMessages[convId] || [];

        const merged = [...existing, ...incoming];

        // Удаление дубликатов по id
        const unique = Array.from(new Map(merged.map((msg) => [msg.id, msg])).values());

        state.allMessages[convId] = unique;
      }
    },

    setConversations: (state: TChatState, action: PayloadAction<string[]>) => {
      state.conversations = action.payload;
    },

    setActiveConversation: (state: TChatState, action: PayloadAction<string>) => {
      state.activeConversation = action.payload;
    },
  },
});

export const { appendNewMessage, setConversations, setActiveConversation } = chatSlice.actions;

export default chatSlice.reducer;
