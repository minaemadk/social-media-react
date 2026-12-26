import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { IUser } from "../types/postsType";
import { getMyProfile } from "../serives/UserServies";
import { clearSession } from "../serives/AuthServies";

interface AuthContextValue {
  logout: () => void;
  refreshUser: () => Promise<void>;
  isReady: boolean;
  user: IUser | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readCachedUser(): IUser | null {
  const raw = localStorage.getItem("UserData");
  if (!raw) return null;

  try {
    return JSON.parse(raw) as IUser;
  } catch {
    return null;
  }
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }

  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<IUser | null>(readCachedUser);

  const logout = useCallback(() => {
    setUser(null);
    clearSession();
    window.location.assign("/login");
  }, []);

  const refreshUser = useCallback(async () => {
    if (!localStorage.getItem("UserToken")) {
      setIsReady(true);
      setUser(null);
      return;
    }

    try {
      const profile = await getMyProfile();
      localStorage.setItem("UserData", JSON.stringify(profile.user));
      setUser(profile.user);
    } catch {
      // keep the cached user; the axios interceptor handles a dead token
    } finally {
      setIsReady(true);
    }
  }, []);

  // sign-in happens in a service, so it announces the new session with an event
  useEffect(() => {
    function onAuthChanged() {
      void refreshUser();
      setUser(readCachedUser());
    }

    window.addEventListener("auth:changed", onAuthChanged);
    return () => window.removeEventListener("auth:changed", onAuthChanged);
  }, [refreshUser]);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const value = useMemo(
    () => ({ logout, refreshUser, isReady, user }),
    [logout, refreshUser, isReady, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}