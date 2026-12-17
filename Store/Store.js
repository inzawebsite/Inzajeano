import { create } from "zustand";

const useGlobalStore = create((set) => ({
  slider: true,
  imageNumber: 0,
  totalNumber: 0,
  info: false,
  showProjects: false,
  showComs: false,
  setShowProjects: (value) => set({ showProjects: value }),
  setShowComs: (value) => set({ showComs: value }),
  setSlider: (value) => set({ slider: value }),
  setInfo: (value) => set({ info: value }),
  setImageNumber: (number) => set({ imageNumber: number }),
  setTotalNumber: (total) => set({ totalNumber: total }),
}));

export default useGlobalStore;
