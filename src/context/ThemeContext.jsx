import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
    // 시간에 따른 자동 모드 결정 (18:00-06:00 = 야간)
    const getAutoMode = () => {
        const hour = new Date().getHours()
        return (hour >= 18 || hour < 6) ? 'night' : 'day'
    }

    const [theme, setTheme] = useState(getAutoMode())
    const [isAutoMode, setIsAutoMode] = useState(true)

    // 테마 변경 시 document에 적용
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    // 자동 모드일 경우 1분마다 체크
    useEffect(() => {
        if (!isAutoMode) return

        const interval = setInterval(() => {
            setTheme(getAutoMode())
        }, 60000) // 1분마다 체크

        return () => clearInterval(interval)
    }, [isAutoMode])

    const toggleTheme = () => {
        setTheme(prev => prev === 'day' ? 'night' : 'day')
        setIsAutoMode(false)
    }

    const setManualTheme = (newTheme) => {
        setTheme(newTheme)
        setIsAutoMode(false)
    }

    const enableAutoMode = () => {
        setIsAutoMode(true)
        setTheme(getAutoMode())
    }

    return (
        <ThemeContext.Provider value={{
            theme,
            isAutoMode,
            isDayMode: theme === 'day',
            isNightMode: theme === 'night',
            toggleTheme,
            setManualTheme,
            enableAutoMode
        }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider')
    }
    return context
}
