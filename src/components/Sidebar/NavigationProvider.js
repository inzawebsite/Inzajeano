"use client";

import { createContext, useContext, useState } from "react";
import { usePathname } from "next/navigation";

const NavigationContext = createContext({ projects: [], commissions: [] });

export function useNavigation() {
  return useContext(NavigationContext);
}

export default function NavigationProvider({ links, children }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(() => ({
    projects: pathname.startsWith("/project/"),
    commissions: pathname.startsWith("/commission/"),
  }));

  function toggleGroup(group) {
    setExpanded((current) => ({ ...current, [group]: !current[group] }));
  }

  return (
    <NavigationContext.Provider value={{ ...links, expanded, toggleGroup }}>{children}</NavigationContext.Provider>
  );
}
