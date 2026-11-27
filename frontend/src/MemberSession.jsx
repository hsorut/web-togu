import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { fetchMemberSessionApi } from './services/api';

const MemberSession = createContext(null);

export function MemberSessionProvider({ children }) {
  const [session, setSession] = useState({ loading: true, member: null });
  const revision = useRef(0);
  const refresh = useCallback(async () => {
    const request = ++revision.current;
    const response = await fetchMemberSessionApi();
    if (request === revision.current) {
      setSession({ loading: false, member: response.success ? response.data : null });
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return <MemberSession.Provider value={{ ...session, refresh }}>{children}</MemberSession.Provider>;
}

export function useMemberSession() {
  return useContext(MemberSession);
}
