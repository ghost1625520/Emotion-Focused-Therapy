import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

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
}

export type Permission = 
  | 'viewPublic' | 'viewCourses' | 'submitWaitlist' | 'loginPortal'
  | 'loginAdmin' | 'viewOwnOrders' | 'viewPurchasedCourses'
  | 'viewCertificates' | 'applyMembership' | 'editProfile'
  | 'editOwnDirectory' | 'appearInMemberDirectory' | 'appearInPublicDirectory'
  | 'cmsEdit' | 'manageOrders' | 'reissueCourseAccess'
  | 'manageApplications' | 'manageSystemSettings'
  | 'manageContent' | 'manageNews' | 'manageCourses' | 'manageMembers'
  | 'manageFAQ' | 'manageNewsletter' | 'manageTaxonomy' | 'manageReports'
  | 'manageAudit' | 'manageUsers' | 'manageSettings';

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  guest: ['viewPublic', 'viewCourses', 'submitWaitlist'],
  member: ['viewPublic', 'viewCourses', 'submitWaitlist', 'loginPortal', 'viewOwnOrders', 'viewPurchasedCourses', 'viewCertificates', 'applyMembership', 'editProfile', 'editOwnDirectory', 'appearInMemberDirectory'],
  professional: ['viewPublic', 'viewCourses', 'submitWaitlist', 'loginPortal', 'viewOwnOrders', 'viewPurchasedCourses', 'viewCertificates', 'applyMembership', 'editProfile', 'editOwnDirectory', 'appearInMemberDirectory', 'appearInPublicDirectory'],
  instructor: ['viewPublic', 'viewCourses', 'submitWaitlist', 'loginPortal', 'viewOwnOrders', 'viewPurchasedCourses', 'viewCertificates', 'applyMembership', 'editProfile', 'editOwnDirectory', 'appearInMemberDirectory', 'appearInPublicDirectory'],
  editor: ['viewPublic', 'viewCourses', 'loginAdmin', 'cmsEdit', 'manageContent', 'manageNews', 'manageFAQ', 'manageNewsletter'],
  staff: ['viewPublic', 'viewCourses', 'submitWaitlist', 'loginPortal', 'loginAdmin', 'viewOwnOrders', 'viewPurchasedCourses', 'viewCertificates', 'applyMembership', 'editProfile', 'editOwnDirectory', 'cmsEdit', 'manageContent', 'manageNews', 'manageCourses', 'manageMembers', 'manageFAQ', 'manageNewsletter', 'manageOrders', 'reissueCourseAccess', 'manageApplications'],
  admin: ['viewPublic', 'viewCourses', 'submitWaitlist', 'loginPortal', 'loginAdmin', 'viewOwnOrders', 'viewPurchasedCourses', 'viewCertificates', 'applyMembership', 'editProfile', 'editOwnDirectory', 'cmsEdit', 'manageContent', 'manageNews', 'manageCourses', 'manageMembers', 'manageFAQ', 'manageNewsletter', 'manageOrders', 'reissueCourseAccess', 'manageApplications', 'manageSystemSettings', 'manageTaxonomy', 'manageReports', 'manageAudit', 'manageUsers', 'manageSettings'],
};

export function useAuth() {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleAuth = async (session: any) => {
      const cached = localStorage.getItem('eft_user_profile');
      let cachedProfile = null;
      if (cached) {
        try { cachedProfile = JSON.parse(cached); } catch(e) {}
      }

      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id, session.user.email ?? '');
      } else {
        setUser(null);
        setProfile(null);
        localStorage.removeItem('eft_user_profile');
        setLoading(false);
      }
    };

    // 1. Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleAuth(session);
    });

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      handleAuth(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const refreshProfile = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) await fetchProfile(session.user.id, session.user.email ?? '');
  };

  const fetchProfile = async (uid: string, sessionEmail?: string) => {
    try {
      // First try local storage cache for speed
      const cached = localStorage.getItem('eft_user_profile');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.uid === uid) setProfile(parsed);
      }

      // Then fetch from DB to be sure
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', uid)
        .single();

      if (data) {
        const newProfile: UserProfile = {
          uid: data.id,
          email: data.email || '',
          displayName: data.display_name || '使用者',
          role: data.role || 'member',
          membershipStatus: data.membership_status || 'active',
          photoURL: data.photo_url || undefined,
        };
        setProfile(newProfile);
        localStorage.setItem('eft_user_profile', JSON.stringify(newProfile));
      } else {
        // Fallback for new users or if profiles table is empty
        const fallback: UserProfile = {
          uid,
          email: sessionEmail || '',
          displayName: '使用者',
          role: 'member',
          membershipStatus: 'none',
        };
        setProfile(fallback);
      }
    } catch (err) {
      console.error('Profile fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const hasPermission = (permission: Permission): boolean => {
    const role = profile?.role || 'guest';
    return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('eft_user_profile');
    setProfile(null);
    setUser(null);
    window.location.href = '/';
  };

  const isAdmin = profile?.role === 'admin';
  const isMember = profile && ['member', 'professional', 'instructor', 'staff', 'admin'].includes(profile.role);

  return { user, profile, loading, isAdmin, isMember, hasPermission, logout, refreshProfile };
}
