import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CategoryId } from "./data/tools";

export type ViewSpec =
  | { type: "home" }
  | { type: "tool"; toolId: string; prefill?: Record<string, string> }
  | { type: "category"; id: CategoryId }
  | { type: "library"; category?: string }
  | { type: "calendar" }
  | { type: "templates" }
  | { type: "favorites" };

export interface SavedItem {
  id: string;
  kind: "output" | "template";
  title: string;
  source: string;
  content: string;
  createdAt: number;
  toolId?: string;
}

interface DashboardContextValue {
  view: ViewSpec;
  navigate: (v: ViewSpec) => void;
  favorites: SavedItem[];
  saveItem: (item: Omit<SavedItem, "id" | "createdAt">) => void;
  removeFavorite: (id: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  aiModalOpen: boolean;
  setAiModalOpen: (open: boolean) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

const STORAGE_KEY = "aibiab-favorites";

export function useDashboard(): DashboardContextValue {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ViewSpec>({ type: "home" });
  const [favorites, setFavorites] = useState<SavedItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as SavedItem[];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState<string | null>(null);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // storage unavailable — favorites stay in memory
    }
  }, [favorites]);

  const navigate = useCallback((v: ViewSpec) => {
    setView(v);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const saveItem = useCallback(
    (item: Omit<SavedItem, "id" | "createdAt">) => {
      setFavorites((prev) => {
        if (prev.some((f) => f.content === item.content && f.title === item.title)) {
          showToast("Already in your favorites");
          return prev;
        }
        showToast("Saved to favorites");
        return [
          {
            ...item,
            id:
              typeof crypto !== "undefined" && "randomUUID" in crypto
                ? crypto.randomUUID()
                : String(Date.now()),
            createdAt: Date.now(),
          },
          ...prev,
        ];
      });
    },
    [showToast]
  );

  const removeFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => prev.filter((f) => f.id !== id));
      showToast("Removed from favorites");
    },
    [showToast]
  );

  const value = useMemo(
    () => ({
      view,
      navigate,
      favorites,
      saveItem,
      removeFavorite,
      toast,
      showToast,
      aiModalOpen,
      setAiModalOpen,
    }),
    [view, navigate, favorites, saveItem, removeFavorite, toast, showToast, aiModalOpen]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}
