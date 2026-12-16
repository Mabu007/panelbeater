import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type DemoRequest = {
  id: string;
  serviceType: string;
  location: string;
  phone: string;
  notes: string;
  status: string;
  createdAt: Date;
  vehicle: { make: string; model: string; registration: string };
};

export type DemoProfile = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  vehicle: { make: string; model: string; registration: string };
};

const initialProfile: DemoProfile = {
  firstName: "Alex",
  lastName: "Morgan",
  phone: "082 555 0148",
  email: "alex.morgan@example.com",
  vehicle: { make: "Volkswagen", model: "Polo GTI", registration: "DEMO 01 GP" }
};

const initialRequests: DemoRequest[] = [
  {
    id: "PB-DEMO-1042",
    serviceType: "Towing / vehicle recovery",
    location: "Sandton, Johannesburg",
    phone: "082 555 0148",
    notes: "Vehicle won't start. Please advise on recovery.",
    status: "reviewing",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
    vehicle: initialProfile.vehicle
  },
  {
    id: "PB-DEMO-1038",
    serviceType: "Panelbeating assessment",
    location: "Rosebank, Johannesburg",
    phone: "082 555 0148",
    notes: "Rear bumper damage after a minor parking incident.",
    status: "completed",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    vehicle: initialProfile.vehicle
  }
];

type DemoUser = {
  uid: string;
  email: string;
  displayName: string;
};

type DemoContextValue = {
  user: DemoUser;
  loading: boolean;
  demoMode: true;
  profile: DemoProfile;
  requests: DemoRequest[];
  updateProfile: (profile: DemoProfile) => void;
  addRequest: (request: Omit<DemoRequest, "id" | "createdAt" | "status">) => void;
  updateRequest: (id: string, status: string) => void;
  resetDemo: () => void;
};

const demoUser: DemoUser = {
  uid: "ekasi-panelbeaters-client-preview",
  email: "alex.morgan@example.com",
  displayName: "Alex Morgan"
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<DemoProfile>(initialProfile);
  const [requests, setRequests] = useState<DemoRequest[]>(initialRequests);

  const value = useMemo<DemoContextValue>(() => ({
    user: demoUser,
    loading: false,
    demoMode: true,
    profile,
    requests,
    updateProfile: setProfile,
    addRequest: (request) => {
      setRequests((current) => [{
        ...request,
        id: `PB-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date(),
        status: "new"
      }, ...current]);
    },
    updateRequest: (id, status) => {
      setRequests((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    },
    resetDemo: () => {
      setProfile(initialProfile);
      setRequests(initialRequests);
    }
  }), [profile, requests]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useAuth() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
