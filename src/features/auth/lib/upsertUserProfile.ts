// Writes/updates user public profile to Firestore 'users/{uid}'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

import type { UserProfile } from '@/entities/member/types';
import { db } from '@/firebase';

export async function upsertUserProfile(profile: UserProfile): Promise<void> {
  // NOTE: We use merge:true to avoid overwriting unknown future fields.
  const ref = doc(db, 'users', profile.uid);
  await setDoc(
    ref,
    {
      uid: profile.uid,
      displayName: profile.displayName,
      photoURL: profile.photoURL,
      email: profile.email,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}
