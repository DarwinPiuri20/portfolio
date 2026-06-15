import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { PrimeReactProvider } from "primereact/api"
import { ThemeProvider } from "./context/ThemeProvider.tsx"
import 'primeicons/primeicons.css'
import './index.css'


createRoot(document.getElementById('root')!).render(


        <StrictMode>
            <ThemeProvider>
                <PrimeReactProvider>
                     <App />
                </PrimeReactProvider>
            </ThemeProvider>
        </StrictMode>

)
