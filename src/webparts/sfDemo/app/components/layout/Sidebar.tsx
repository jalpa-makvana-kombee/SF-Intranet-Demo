import * as React from 'react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    FileText,
    Info,
    Calendar,
    Users,
    Video,
    BookOpen,
    MessageSquare,
    Link as LinkIcon,
    Settings,
    ChevronRight,
    ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock navigation data based on screenshot
const NAV_ITEMS = [
    { icon: Home, label: 'Home', path: '/' },
    {
        icon: FileText,
        label: 'About the Company',
        path: '/about',
        hasSubmenu: true,
        subItems: [
            { label: 'Company Overview', path: '/about/overview' },
            { label: 'Our Journey', path: '/about/journey' },
            { label: 'Leadership Messages', path: '/about/leadership' },
            { label: 'Notices & Circulars', path: '/about/notices' },
            { label: 'News Archive', path: '/about/news' },
        ]
    },
    { icon: Info, label: 'Information', path: '/info', hasSubmenu: true },
    {
        icon: Calendar,
        label: 'Events & Calendar',
        path: '/events',
        hasSubmenu: true,
        subItems: [
            { label: 'Master Calendar', path: '/events/calendar' },
            { label: 'Upcoming Events', path: '/events/upcoming' },
            { label: 'Past Events', path: '/events/past' },
            { label: 'Holiday Calendar', path: '/events/holidays' },
        ]
    },
    {
        icon: Video,
        label: 'Media Center',
        path: '/media',
        hasSubmenu: true,
        subItems: [
            { label: 'Photo Gallery', path: '/media/gallery' },
            { label: 'Video Library', path: '/media/videos' },
            { label: 'Leadership Videos', path: '/media/leadership' },
            { label: 'Brand Assets', path: '/media/assets' },
            { label: 'Downloads', path: '/media/downloads' },
        ]
    },
    {
        icon: Users,
        label: 'People',
        path: '/people',
        hasSubmenu: true,
        subItems: [
            { label: 'Employee Directory', path: '/people/directory' },
            { label: 'Org Chart', path: '/people/org-chart' },
            { label: 'Awards & Recognition', path: '/people/awards' },
            { label: 'Employee Spotlight', path: '/people/spotlight' },
        ]
    },
    { icon: BookOpen, label: 'Policies & Knowledge', path: '/policies', hasSubmenu: true },
    { icon: MessageSquare, label: 'Surveys & Feedback', path: '/surveys', hasSubmenu: true },
    { icon: LinkIcon, label: 'Quick Access', path: '/quick-access', hasSubmenu: true },
    { icon: Settings, label: 'Administration', path: '/admin', hasSubmenu: true },
];

interface SidebarProps {
    isOpen: boolean;
    toggle: () => void;
}

const Sidebar = ({ isOpen, toggle }: SidebarProps) => {
    const location = useLocation();
    const [expandedItem, setExpandedItem] = useState<string | null>('About the Company');

    const toggleExpand = (label: string) => {
        if (!isOpen) {
            toggle();
            setExpandedItem(label);
            return;
        }
        setExpandedItem(prev => prev === label ? null : label);
    };

    return (
        <aside
            className={cn(
                "fixed inset-y-0 left-0 z-50 flex flex-col bg-card text-card-foreground shadow-xl transition-all duration-300 lg:static border-r border-border/50",
                isOpen
                    ? "w-72 translate-x-0"
                    : "w-72 -translate-x-full lg:w-16 lg:translate-x-0",
                "lg:h-[calc(100vh-4rem)] overflow-x-hidden"
            )}
        >
            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-2 py-6 space-y-2 custom-scrollbar">
                {NAV_ITEMS.map((item) => {
                    const isExpanded = expandedItem === item.label;
                    const isActive = location.pathname === item.path || item.subItems?.some(sub => location.pathname === sub.path);

                    const content = (
                        <div className={cn(
                            "flex items-center gap-3 transition-all duration-300",
                            !isOpen && "justify-center gap-0"
                        )}>
                            <div className={cn(
                                "flex items-center justify-center rounded-xl transition-all duration-300",
                                !isOpen ? "h-10 w-10" : "h-5 w-5",
                                isActive && !isOpen && "bg-[#8B7355] shadow-lg shadow-[#8B7355]/20"
                            )}>
                                <item.icon size={!isOpen ? 20 : 18} className={cn(
                                    "transition-colors",
                                    isActive ? (isOpen ? "text-[#8B7355]" : "text-white") : "text-muted-foreground/70 group-hover:text-foreground"
                                )} />
                            </div>
                            {isOpen && (
                                <span className={cn(
                                    "font-medium whitespace-nowrap overflow-hidden transition-all duration-300",
                                    isActive ? "text-[#8B7355]" : "text-muted-foreground group-hover:text-foreground"
                                )}>
                                    {item.label}
                                </span>
                            )}
                        </div>
                    );

                    const triggerClassName = cn(
                        "group w-full flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-200",
                        isActive && isOpen ? "bg-[#8B7355]/5" : "hover:bg-accent",
                        !isOpen && "px-0 justify-center"
                    );

                    return (
                        <div key={item.label} className="space-y-1">
                            {item.hasSubmenu ? (
                                <button
                                    onClick={() => toggleExpand(item.label)}
                                    className={triggerClassName}
                                    title={!isOpen ? item.label : undefined}
                                >
                                    {content}
                                    {isOpen && (
                                        isExpanded ? <ChevronDown size={14} className="text-muted-foreground/50" /> : <ChevronRight size={14} className="text-muted-foreground/50" />
                                    )}
                                </button>
                            ) : (
                                <Link
                                    to={item.path}
                                    className={triggerClassName}
                                    title={!isOpen ? item.label : undefined}
                                >
                                    {content}
                                </Link>
                            )}

                            {item.hasSubmenu && isExpanded && item.subItems && isOpen && (
                                <div className="ml-9 space-y-1 animate-in slide-in-from-left-2 duration-200">
                                    {item.subItems.map((sub) => (
                                        <Link
                                            key={sub.path}
                                            to={sub.path}
                                            className={cn(
                                                "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                                location.pathname === sub.path
                                                    ? "text-[#8B7355] bg-[#8B7355]/5"
                                                    : "text-muted-foreground/80 hover:text-foreground hover:bg-accent"
                                            )}
                                        >
                                            {sub.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
};

export default Sidebar;
