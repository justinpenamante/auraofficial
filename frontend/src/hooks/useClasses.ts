
import { useContext } from "react";

import { ClassContext } from "@/context/class-context";

export function useClasses() {
  const context = useContext(ClassContext);

  if (!context) {
    throw new Error(
      "useClasses must be used within ClassProvider"
    );
  }

  return context;
}
