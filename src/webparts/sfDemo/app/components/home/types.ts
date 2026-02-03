export interface WidgetBaseProps {
    className?: string;
}

// Resources Widget Types
export interface ResourceItem {
    icon: any; // Lucide icon component
    label: string;
    path?: string;
}

export interface QuickLinkItem {
    icon: any;
    label: string;
    path?: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

// Team Widget Types
export interface ProjectItem {
    title: string;
    description: string;
    status: 'Active' | 'On Hold' | 'Completed';
    progress: number;
    dueDate: string;
    members: string[]; // URLs for avatars
}

export interface WeatherData {
    location: string;
    temp: number;
    condition: string;
    high: number;
    low: number;
    humidity: number;
    forecast: Array<{
        day: string;
        icon: any; // Lucide icon or string
        high: number;
        low: number;
    }>;
}

// Dashboard Widgets Types (Existing)
export interface EventItem {
    day: string;
    month: string;
    title: string;
    time: string;
    tag?: string;
}

export interface HolidayItem {
    day: string;
    month: string;
    title: string;
    type: string;
}

export interface MilestoneItem {
    name: string;
    role: string;
    date: string;
    daysLeft: string;
    img: string;
}
