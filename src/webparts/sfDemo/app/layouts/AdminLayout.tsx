import * as React from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, Bell, Grid, Moon, Sun } from 'lucide-react';
import useToggle from '@/hooks/useToggle';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import { useTheme } from '@/components/theme/ThemeProvider';

const AdminLayout = () => {
    const { theme, setTheme } = useTheme();
    const [isSidebarOpen, toggleSidebar] = useToggle(typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);

    return (
        <div className="flex h-screen flex-col bg-muted/40 text-foreground">
            {/* Header - Full Width */}
            <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between bg-background px-6 border-b border-border">
                <div className="flex items-center gap-4">
                    <button onClick={toggleSidebar} className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                        <Menu size={20} />
                    </button>
                    {/* Logo - Always visible now */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded bg-[#8B7355] text-primary-foreground font-bold text-[10px]">SF</div>
                        <span className="font-bold text-foreground">Service Foods</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">

                    <div className="relative hidden md:block">
                        {/* Search Mock */}
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="relative rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background"></span>
                        </button>
                        <button className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                            <Grid size={20} />
                        </button>
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <div className="h-8 w-8 overflow-hidden rounded-full border border-border">
                            <img src="https://i.pravatar.cc/100?img=12" alt="User" className="h-full w-full object-cover" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Layout Container */}
            <div className="flex flex-1 overflow-hidden relative">
                {/* Mobile Backdrop Overlay */}
                {isSidebarOpen && (
                    <div
                        onClick={toggleSidebar}
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden animate-in fade-in duration-300"
                    />
                )}

                {/* Sidebar */}
                <Sidebar isOpen={isSidebarOpen} toggle={toggleSidebar} />

                {/* Page Content */}
                <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
                    <main className="w-full flex-1 p-6">
                        <Outlet />
                        <Footer />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
