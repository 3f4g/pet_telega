export type UserId = string;

export interface UserProfile {
  uid: UserId;
  displayName: string | null;
  photoURL: string | null;
  email: string | null;
  updatedAt: number; // unix ms
}
