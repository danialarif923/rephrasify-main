import { create } from "zustand";

const useToken = create((set) => ({
  token: "",
  setToken: (newToken) => set({ token: newToken ?? "" }),
}));

const useAdminToken = create((set) => ({
  adminToken: "",
  setAdminToken: (newToken) => set({ adminToken: newToken ?? "" }),
}));

const useProfile = create((set) => ({
  profile: null,
  setProfile: (newProfile) => set({ profile: newProfile }),
}));

const usePlans = create((set) => ({
  plan: "",
  setPlan: (newPlan) => set({ plan: newPlan ?? "" }),
}));

const useAdmins = create((set) => ({
  admins: [],
  setAdmins: (newAdmins) => set({ admins: newAdmins ?? [] }),
}));
const useReports = create((set) => ({
  reportData: null,
  setReportData: (newReport) => set({ reportData: newReport ?? null }),
}));
const useTickets = create((set) => ({
  tickets: null,
  setTickets: (newReport) => set({ tickets: newReport ?? null }),
}));

const useDashboardData = create((set) => ({
  dashboardData: null,
  setDashboardData: (newDashboardData) =>
    set({ dashboardData: newDashboardData }),
}));

const useToolsData = create((set) => ({
  toolsData: [],
  setToolsData: (newToolsData) => set({ toolsData: newToolsData }),
}));
const useUser = create((set) => ({
  user: null,
  setUser: (newUser) => set({ user: newUser }),
}));

export {
  useToken,
  useProfile,
  usePlans,
  useReports,
  useAdminToken,
  useDashboardData,
  useAdmins,
  useToolsData,
  useTickets,
  useUser,
};
