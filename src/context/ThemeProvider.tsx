import {useEffect,useState} from "react";
import {ThemeContext, type Theme} from "./ThemeContext.ts";

const THEMES = {
    light: 'https://unpkg.com/primereact/resources/themes/lara-light-purple/theme.css',
    dark:  'https://unpkg.com/primereact/resources/themes/lara-dark-purple/theme.css',
}

export const ThemeProvider = ({children}:{children: React.ReactNode}) => {
    const [theme, setTheme] = useState<Theme>(
        ()=>(localStorage.getItem('theme') as Theme) ?? 'light'
    )
    useEffect(()=>{
        let link = document.getElementById('prime-theme') as HTMLLinkElement | null
        if (!link) {
            link = document.createElement('link')
            link.id = 'prime-theme'
            link.rel = 'stylesheet'
            document.head.appendChild(link)
        }
        link.href = THEMES[theme]
        localStorage.setItem('theme', theme)

        document.documentElement.classList.toggle('dark', theme === 'dark')
    },[theme])

    const toggleTheme = () => setTheme(t=> t === 'light' ? 'dark' : 'light')

    return (
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

