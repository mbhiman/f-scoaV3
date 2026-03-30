import { create } from "zustand";

interface StudentUser {
  id: string;
  name: string;
  email: string;
  initials: string;
}

interface StudentUIState {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (v: boolean) => void;
}

interface StudentAuthState {
  user: StudentUser | null;
  isAuthenticated: boolean;
  login: (user: StudentUser) => void;
  logout: () => void;
}

export const useStudentUIStore = create<StudentUIState>((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
}));

export const useStudentAuthStore = create<StudentAuthState>((set) => ({
  // Mock: pre-authenticated for demo
  user: {
    id: "STU-2024-0842",
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    initials: "RV",
  },
  isAuthenticated: true,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
