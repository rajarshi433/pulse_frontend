import { create } from "zustand";

type AuthState = {
    email: string;
    otp: string;

    setSignupData: (email: string) => void;
    setOtp: (otp: string) => void;
    clear: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
    email: "",
    otp: "",

    setSignupData: (email) => set({ email }),

    setOtp: (otp) => set({ otp }),

    clear: () => set({ email: "", otp: "" }),
}));
