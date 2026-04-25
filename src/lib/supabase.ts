// @ts-nocheck
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials missing! VITE_SUPABASE_URL=' + supabaseUrl + 
    ' VITE_SUPABASE_ANON_KEY=' + (supabaseAnonKey ? '(set)' : '(empty)')
  );
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

export type TableName =
  | 'profiles'
  | 'news_items'
  | 'courses'
  | 'members'
  | 'faqs'
  | 'pages'
  | 'pages_content'
  | 'taxonomies'
  | 'subscribers'
  | 'audit_logs'
  | 'membership_applications'
  | 'contact_messages'
  | 'enrollments'
  | 'orders';
