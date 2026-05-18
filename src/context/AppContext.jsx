import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [userRole, setUserRole] = useState(null); // 'alumni' | 'requestor' | null
  const [userProfile, setUserProfile] = useState(null);

  const [pledgedPrograms, setPledgedPrograms] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pledgedPrograms') || '[]');
    } catch { return []; }
  });

  const [requestedPrograms, setRequestedPrograms] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('requestedPrograms') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('pledgedPrograms', JSON.stringify(pledgedPrograms));
  }, [pledgedPrograms]);

  useEffect(() => {
    localStorage.setItem('requestedPrograms', JSON.stringify(requestedPrograms));
  }, [requestedPrograms]);

  const login = (role) => setUserRole(role);
  const logout = () => {
    setUserRole(null);
    setUserProfile(null);
  };

  const addPledge = (pledge) => {
    setPledgedPrograms(prev => {
      const exists = prev.find(p => p.subprogramId === pledge.subprogramId);
      if (exists) {
        return prev.map(p => p.subprogramId === pledge.subprogramId ? pledge : p);
      }
      return [...prev, pledge];
    });
  };

  const removePledge = (subprogramId) => {
    setPledgedPrograms(prev => prev.filter(p => p.subprogramId !== subprogramId));
  };

  const addRequest = (request) => {
    setRequestedPrograms(prev => {
      const exists = prev.find(p => p.subprogramId === request.subprogramId);
      if (exists) {
        return prev.map(p => p.subprogramId === request.subprogramId ? request : p);
      }
      return [...prev, request];
    });
  };

  const removeRequest = (subprogramId) => {
    setRequestedPrograms(prev => prev.filter(p => p.subprogramId !== subprogramId));
  };

  return (
    <AppContext.Provider value={{
      userRole,
      userProfile,
      setUserProfile,
      login,
      logout,
      pledgedPrograms,
      addPledge,
      removePledge,
      requestedPrograms,
      addRequest,
      removeRequest,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
