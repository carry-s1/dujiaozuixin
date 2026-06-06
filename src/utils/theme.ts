import { ref, watch } from 'vue'

const TEA_THEME_KEY = 'dujiao_theme'

type Theme = 'light' | 'dark'

const getSavedTheme = (): Theme | null => {
    return localStorage.getItem(TEA_THEME_KEY) as Theme | null
}

const getInitialTheme = (): Theme => {
    const savedTheme = getSavedTheme()
    return savedTheme === 'dark' ? savedTheme : 'dark'
}

const theme = ref<Theme>(getInitialTheme())

const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement
    if (newTheme === 'dark') {
        root.classList.add('dark')
    } else {
        root.classList.remove('dark')
    }
    localStorage.setItem(TEA_THEME_KEY, newTheme)
}

// Watch for changes and apply
watch(theme, (newVal) => {
    applyTheme(newVal)
}, { immediate: true })

export const useTheme = () => {
    const toggleTheme = () => {
        theme.value = theme.value === 'dark' ? 'light' : 'dark'
    }

    return {
        theme,
        toggleTheme
    }
}
