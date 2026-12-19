import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../supabase';

export default function ProtectedRoute({ children }) {
  const [allowed, setAllowed] = useState(isSupabaseConfigured ? null : false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAllowed(false);
      return;
    }

    const check = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return setAllowed(false);

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        setAllowed(profile?.role === 'admin');
      } catch {
        setAllowed(false);
      }
    };
    check();
  }, []);

  if (allowed === null) return null;
  if (!allowed) return <Navigate to="/login" />;

  return children;
}
