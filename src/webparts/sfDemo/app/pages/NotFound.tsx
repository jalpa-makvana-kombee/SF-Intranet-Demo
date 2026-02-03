import * as React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const NotFound = () => {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-500 text-center px-6">
            <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-[#8B7355]/20 blur-xl animate-pulse" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white dark:bg-card border-4 border-[#8B7355]/10">
                    <AlertTriangle size={48} className="text-[#8B7355]" />
                </div>
            </div>

            <div className="space-y-3 max-w-md">
                <h1 className="text-5xl font-extrabold tracking-tight text-foreground">404</h1>
                <h2 className="text-2xl font-bold text-foreground">Page Not Found</h2>
                <p className="text-muted-foreground font-medium">
                    The page you are looking for doesn't exist or has been moved.
                    Please check the URL or return to the dashboard.
                </p>
            </div>

            <Button asChild size="lg" className="bg-[#8B7355] hover:bg-[#8B7355]/90 text-white font-bold h-12 px-8 rounded-xl shadow-lg shadow-[#8B7355]/20 transition-all hover:scale-105">
                <Link to="/" className="flex items-center gap-2">
                    <Home size={18} />
                    Back to Dashboard
                </Link>
            </Button>

            {/* Decorative background elements */}
            <div className="fixed -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
                <div className="font-black text-[20rem]">SF</div>
            </div>
        </div>
    );
};

export default NotFound;
