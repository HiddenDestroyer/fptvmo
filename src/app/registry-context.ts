// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from "react"

import type { Registry } from "./registry"

export const RegistryContext = createContext<Registry | null>(null)

/** The app's route, navigation and Dashboard widget registry. */
export function useRegistry(): Registry {
  const registry = useContext(RegistryContext)
  if (!registry) throw new Error("useRegistry outside RegistryContext")
  return registry
}
