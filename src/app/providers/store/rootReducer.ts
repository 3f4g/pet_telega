import {combineReducers} from '@reduxjs/toolkit'

import { authReducer } from '@/features/auth/model/';
import { chatReducer } from '@/features/chat/store';

export const rootReducer = combineReducers({
  auth: authReducer,
  chat: chatReducer,
});