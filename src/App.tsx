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
                        background: 'white',
                        color: '#000',
                        fontWeight: 'bold',
                        padding: '8px 8px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    },
                }}
            />
        </>
    );
}

export default App;
