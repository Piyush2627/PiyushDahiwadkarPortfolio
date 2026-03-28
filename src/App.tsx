import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { router } from './router/Router';

function App() {
    return (
        <>
            <RouterProvider router={router} />
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        borderRadius: '999px',
                        background: '#0f172a',
                        color: '#fff',
                        fontWeight: 'bold',
                        padding: '12px 24px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    },
                }}
            />
        </>
    );
}

export default App;
