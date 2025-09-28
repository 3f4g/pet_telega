import { useCallback, useEffect, useRef, useState } from 'react';

import {
  collection,
  query,
  where,
  onSnapshot,
  orderBy,
  addDoc,
  serverTimestamp,
  doc,
  setDoc,
  getDoc,
} from 'firebase/firestore';
import { useSelector, useDispatch } from 'react-redux';

import { selectUser } from '@/features/auth/model/selectors';
import { db } from '@/firebase';

import type { AppDispatch } from '@/app/providers/store/store';

import {
  appendNewMessage,
  setActiveConversation,
  setConversations,
} from '../store/slices/chatSlice';

import { selectActiveConversation } from '../store/selectors/selectors';

interface Message {
  id: string;
  userId: string;
  text: string;
  createdAt: any;
}

export function useChat() {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector(selectUser);

  const conversations = useSelector((state: any) => state.chat.conversations); // можно вынести в селектор
  const activeConversation = useSelector(selectActiveConversation);

  const [text, setText] = useState('');

  const unsubscribeRefs = useRef<Record<string, () => void>>({});

  // Подписка на список бесед
  useEffect(() => {
    const q = query(
      collection(db, 'conversations'),
      where('participants', 'array-contains', currentUser.uid),
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const convIds = snapshot.docs.map((doc) => doc.id);
      dispatch(setConversations(convIds));

      if (!activeConversation && convIds.length > 0) {
        dispatch(setActiveConversation(convIds[0])); // автооткрытие первого чата
      }
    });

    return () => unsub();
  }, [currentUser.uid]);

  // Подписка на сообщения всех бесед
  // useEffect(() => {
  //   Object.values(unsubscribeRefs.current).forEach((unsub) => unsub());
  //   unsubscribeRefs.current = {};

  //   conversations.forEach((convId) => {
  //     const q = query(collection(db, 'chats', convId, 'messages'), orderBy('createdAt'));

  //     const unsub = onSnapshot(q, (snapshot) => {
  //       const messages = snapshot.docs.map((doc) => ({
  //         id: doc.id,
  //         // ...doc.data(),
  //         ...data,
  //       })) as Message[];

  //       dispatch(appendNewMessage({ [convId]: messages }));
  //     });

  //     unsubscribeRefs.current[convId] = unsub;
  //   });

  //   return () => {
  //     Object.values(unsubscribeRefs.current).forEach((unsub) => unsub());
  //   };
  // }, [conversations]);

  useEffect(() => {
    // Отписываемся от всех предыдущих
    Object.values(unsubscribeRefs.current).forEach((unsub) => unsub());
    unsubscribeRefs.current = {};

    conversations.forEach((convId) => {
      const q = query(collection(db, 'chats', convId, 'messages'), orderBy('createdAt'));

      const unsub = onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map((doc) => {
          const data = doc.data();
          const time = data.createdAt?.toMillis ? data.createdAt.toMillis() : null;

          return {
            id: doc.id,
            ...data,
            createdAt: time,
          } as Message;
        });

        dispatch(appendNewMessage({ [convId]: messages }));
      });

      unsubscribeRefs.current[convId] = unsub;
    });

    return () => {
      Object.values(unsubscribeRefs.current).forEach((unsub) => unsub());
    };
  }, [conversations]);

  const handleSend = useCallback(async () => {
    if (!text.trim() || !activeConversation) return;

    await addDoc(collection(db, 'chats', activeConversation, 'messages'), {
      userId: currentUser.uid,
      text,
      createdAt: serverTimestamp(),
    });

    setText('');
  }, []);

  const handleStartChat = useCallback(async (targetUserId: string) => {
    const [user1, user2] = [currentUser.uid, targetUserId].sort();
    const convId = `${user1}_${user2}`;
    const ref = doc(db, 'conversations', convId);
    const snapshot = await getDoc(ref);

    if (!snapshot.exists()) {
      await setDoc(ref, {
        participants: [user1, user2],
        createdAt: serverTimestamp(),
      });
    }

    dispatch(setActiveConversation(convId));
  }, []);

  return {
    handleStartChat,
    handleSend,
  };
}
