import { Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';

import { ModalProvider } from '@stores/ModalContext';
import { AuthProvider } from '@/react/context/AuthContext';
import { StudioMediaUploadProvider } from '@/react/context/StudioMediaUploadContext';
import VideoUploadMiniPanel from '@/react/components/features/VideoUploadMiniPanel/VideoUploadMiniPanel';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 15,
            retry: 1,
            refetchOnWindowFocus: true,
        },
    },
});

function Provider() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <StudioMediaUploadProvider>
                    <ModalProvider>
                        <Outlet />
                        <ToastContainer position="top-right" theme="dark" newestOnTop closeOnClick />
                    </ModalProvider>
                    <VideoUploadMiniPanel />
                </StudioMediaUploadProvider>
            </AuthProvider>
        </QueryClientProvider>
    );
}

export default Provider;
