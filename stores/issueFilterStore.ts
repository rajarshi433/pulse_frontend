"use client";

import { create } from "zustand";

type FiltersState = {
  /* values */
  search: string;

  statusIds: number[];
  createdByIds: number[];

  fromDate?: Date;
  toDate?: Date;

  /* UI */
  isAdvancedOpen: boolean;

  /* setters */
  setSearch: (v: string) => void;

  setStatusIds: (v: number[]) => void;
  setCreatedByIds: (v: number[]) => void;

  setFromDate: (d?: Date) => void;
  setToDate: (d?: Date) => void;

  toggleAdvanced: () => void;

  reset: () => void;
};

export const useIssueFilterStore = create<FiltersState>((set, get) => ({
  /* values */
  search: "",

  statusIds: [],
  createdByIds: [],

  fromDate: undefined,
  toDate: undefined,

  /* ui */
  isAdvancedOpen: false,

  /* setters */

  setSearch: (search) => set({ search }),

  setStatusIds: (statusIds) => set({ statusIds }),
  setCreatedByIds: (createdByIds) => set({ createdByIds }),

  setFromDate: (fromDate) => set({ fromDate }),
  setToDate: (toDate) => set({ toDate }),

  /* ⭐ FIXED toggle with logs */
  toggleAdvanced: () =>
    set((s) => {
      console.log("toggleAdvanced clicked →", !s.isAdvancedOpen);
      return { isAdvancedOpen: !s.isAdvancedOpen };
    }),

  /* ⭐ reset everything */
  reset: () =>
    set(() => {
      console.log("RESET ALL FILTERS");

      return {
        search: "",
        statusIds: [],
        createdByIds: [],
        fromDate: undefined,
        toDate: undefined,
        isAdvancedOpen: false,
      };
    }),
}));