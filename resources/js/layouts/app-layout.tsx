// AppLayout.tsx
import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import { type BreadcrumbItem } from '@/types';
import { type ReactNode, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { Toaster, toast } from 'react-hot-toast';
import { CircleCheck } from 'lucide-react';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default ({ children, breadcrumbs, ...props }: AppLayoutProps) => {
    const { flash }: any = usePage().props;

    useEffect(() => {
        if (flash?.toast) {
            if (flash.toast.type === 'success') toast.success(flash.toast.message);
            else if (flash.toast.type === 'error') toast.error(flash.toast.message);
            else toast(flash.toast.message);
        }
    }, [flash]);

    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
            {children}
            <Toaster
                position="top-center"
                toastOptions={{
                    duration: 4000,
                    style: {
                        padding: '16px',
                        borderRadius: '12px',
                        fontWeight: '500',
                        fontSize: '14px',
                        color: '#ffffffff',
                    },
                    success: {
                        icon: <CircleCheck />,
                        style: { background: '#000000ff', color: 'white' },
                    },
                    error: {
                        icon: '❌',
                        style: { background: 'red', color: 'white' },
                    },
                    loading: {
                        icon: '⏳',
                        style: { background: 'blue', color: 'white' },
                    },
                }}
            />

        </AppLayoutTemplate>
    );
};
