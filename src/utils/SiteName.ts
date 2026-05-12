export const getSiteName = (): string => {
    const theme = import.meta.env.VITE_USE_THEME as string
    const refcode = localStorage.getItem("refcode")
  
    if (theme === "WLC_ADMIN") {
      if (refcode === "moph") {
        return "MOPH_ADMIN"
      }
      return "WLC_ADMIN"
    }
  
    return theme
  }