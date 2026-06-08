import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface ThemeContextType {
  isDark: boolean;
  isMember: boolean;
  toggleTheme: () => void;
  toggleMember: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  isMember: false,
  toggleTheme: () => {},
  toggleMember: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
    if (isMember) {
      document.body.classList.add('member-mode');
    } else {
      document.body.classList.remove('member-mode');
    }
  }, [isDark, isMember]);

  const toggleTheme = useCallback(() => setIsDark(prev => !prev), []);
  const toggleMember = useCallback(() => setIsMember(prev => !prev), []);

  return (
    <ThemeContext.Provider value={{ isDark, isMember, toggleTheme, toggleMember }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
