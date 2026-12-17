"use client";

import { createContext, useContext } from "react";

const NavigationContext = createContext({ projects: [], commissions: [] });

export function useNavigation() {
  return useContext(NavigationContext);
}

export default function NavigationProvider({ links, children }) {
  return (
    <NavigationContext.Provider value={links}>{children}</NavigationContext.Provider>
  );
}
