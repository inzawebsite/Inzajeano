import { create } from "zustand";

const useGlobalStore = create((set) => ({
  slider: true,
  imageNumber: 0,
  info: false,
  setSlider: (value) => set({ slider: value }),
  setInfo: (value) => set({ info: value }),
  setImageNumber: (number) => set({ imageNumber: number }),
}));

export default useGlobalStore;
