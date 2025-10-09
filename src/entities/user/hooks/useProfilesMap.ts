import { useEffect, useRef, useState } from 'react';

import { doc, onSnapshot } from 'firebase/firestore';

import type { UserId, UserProfile } from '@/entities/member/types';
import { db } from '@/firebase';

// Subscribe to many user profiles by ids, return a map { uid -> profile }
export function useProfilesMap(userIds: UserId[]) {
  const [map, setMap] = useState<Record<UserId, UserProfile | undefined>>({});
  const prevKeysRef = useRef<string>('');

  useEffect(() => {
    const key = [...new Set(userIds)].sort().join('|');
    if (key === prevKeysRef.current) return;
    prevKeysRef.current = key;

    const unsubs: Array<() => void> = [];
    const nextMap: Record<UserId, UserProfile | undefined> = {};

    [...new Set(userIds)].forEach((uid) => {
      const ref = doc(db, 'users', uid);
      const unsub = onSnapshot(ref, (snap) => {
        nextMap[uid] = snap.exists() ? (snap.data() as UserProfile) : undefined;
        // NOTE: clone to trigger state updates
        setMap((prev) => ({ ...prev, [uid]: nextMap[uid] }));
      });
      unsubs.push(unsub);
    });

    return () => {
      unsubs.forEach((fn) => fn());
    };
  }, [userIds]);

  return map;
}
