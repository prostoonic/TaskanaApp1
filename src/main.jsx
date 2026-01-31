import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeProvider';
import { TaskProvider } from './context/TaskProvider';
import App from './App';

import '@/assets/global.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider>
            <TaskProvider>
                <App />
            </TaskProvider>
        </ThemeProvider>
    </StrictMode>
);
