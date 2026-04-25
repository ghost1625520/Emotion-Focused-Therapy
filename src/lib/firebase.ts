// Mock Firebase for now as requested to withdraw Firebase plan
export const auth = {
  currentUser: null as any
};

export const db = {} as any;

export const signInWithGoogle = async () => {
  console.log('Mock sign in with Google');
  return null;
};

export const logout = async () => {
  console.log('Mock logout');
  localStorage.removeItem('eft_user_profile');
  window.location.href = '/';
};

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export type UserRole = 
  | 'guest' 
  | 'member' 
  | 'professional' 
  | 'instructor' 
  | 'editor' 
  | 'staff' 
  | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  membershipStatus: 'none' | 'pending' | 'active' | 'expired';
  photoURL?: string;
  createdAt?: any;
}

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  return null;
};

export const createUserProfile = async (user: any): Promise<UserProfile> => {
  return {} as UserProfile;
};

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  console.error('Mock Firestore Error:', error);
}
