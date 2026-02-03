import * as React from 'react';
import { useState } from 'react';
import { Calendar, Clock, MapPin, Globe } from 'lucide-react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const TABS = [
    { id: 'upcoming', label: 'Upcoming Events' },
    { id: 'holidays', label: 'Holidays' },
    { id: 'past', label: 'Past Events' },
];

const EVENTS = [
    {
        id: 1,
        day: '8',
        month: 'JAN',
        title: 'Operations & Supply Planning',
        category: 'Meeting',
        categoryColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
        description: 'Quarterly planning session to align supply chain, inventory planning, and delivery operations for Q1.',
        time: '09:00',
        location: 'Conference Center',
        type: 'upcoming'
    },
    {
        id: 2,
        day: '15',
        month: 'JAN',
        title: 'New Product Launch Webinar',
        category: 'Webinar',
        categoryColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
        description: 'Live introduction of our latest food products, sourcing details, and usage insights for chefs and partners.',
        time: '14:00',
        location: 'Virtual',
        isVirtual: true,
        type: 'upcoming'
    },
    {
        id: 3,
        day: '28',
        month: 'JAN',
        title: 'Logistics & Delivery Optimization Day',
        category: 'Retreat',
        categoryColor: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
        description: 'Review of delivery routes, cold-chain handling, and service improvement initiatives.',
        time: '08:00',
        location: 'Mountain Resort',
        type: 'upcoming'
    },
    {
        id: 4,
        day: '22',
        month: 'JAN',
        title: 'Culinary Team Collaboration Session',
        category: 'Social',
        categoryColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
        description: 'Hands-on session with culinary team to test new products and improve menu applications.',
        time: '10:00',
        location: 'City Park',
        type: 'upcoming'
    },
    {
        id: 5,
        day: '5',
        month: 'FEB',
        title: 'Company Town Hall – Service Foods',
        category: 'Meeting',
        categoryColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
        description: 'Leadership update, company performance review, and future growth plans.',
        time: '15:00',
        location: 'Main Auditorium',
        type: 'upcoming'
    },
];

const EventsCalendar = () => {
    const [activeTab, setActiveTab] = useState('upcoming');

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                    <Calendar size={24} />
                </div>
                <h1 className="text-2xl font-bold text-foreground">Events & Calendar</h1>
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-border">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "pb-4 text-sm font-medium transition-all relative",
                            activeTab === tab.id
                                ? "text-[#8B7355]"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B7355] animate-in slide-in-from-left-full duration-300" />
                        )}
                    </button>
                ))}
            </div>

            {/* Event List */}
            <div className="space-y-4">
                {EVENTS.filter(event => event.type === activeTab).map((event) => (
                    <div key={event.id} className="bg-card border border-border rounded-2xl p-6 flex items-start gap-6 hover:shadow-md transition-shadow group">
                        {/* Date Column */}
                        <div className="flex flex-col items-center justify-center min-w-[60px] text-center">
                            <span className="text-3xl font-bold text-foreground">{event.day}</span>
                            <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">{event.month}</span>
                        </div>

                        {/* Content Column */}
                        <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-3 flex-wrap">
                                <h3 className="text-xl font-bold text-foreground group-hover:text-[#8B7355] transition-colors">
                                    {event.title}
                                </h3>
                                <Badge variant="secondary" className={cn("rounded-md border-transparent font-medium", event.categoryColor)}>
                                    {event.category}
                                </Badge>
                            </div>

                            <p className="text-muted-foreground leading-relaxed max-w-3xl">
                                {event.description}
                            </p>

                            <div className="flex items-center gap-6 text-sm text-muted-foreground/80">
                                <div className="flex items-center gap-1.5">
                                    <Clock size={16} className="text-[#8B7355]" />
                                    <span>{event.time}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {event.isVirtual ? <Globe size={16} className="text-[#8B7355]" /> : <MapPin size={16} className="text-[#8B7355]" />}
                                    <span>{event.location}</span>
                                </div>
                            </div>
                        </div>

                        {/* Action Column */}
                        <div className="self-center">
                            <Button variant="brand" className="px-6 h-10 font-bold shadow-none">
                                RSVP
                            </Button>
                        </div>
                    </div>
                ))}

                {/* Empty State */}
                {EVENTS.filter(event => event.type === activeTab).length === 0 && (
                    <div className="py-20 bg-card border border-dashed border-border rounded-3xl flex flex-col items-center justify-center text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground/50">
                            <Calendar size={32} />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-bold text-xl">No {activeTab} events</h4>
                            <p className="text-muted-foreground max-w-xs">
                                There are no records found for this category at the moment.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventsCalendar;
