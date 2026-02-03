import * as React from 'react';
import { useState } from 'react';
import { Calendar, Clock, MapPin, Globe } from 'lucide-react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { fetchEvents, IEvent } from '@/services/listService';

const TABS = [
    { id: 'upcoming', label: 'Upcoming Events' },
    { id: 'holidays', label: 'Holidays' },
    { id: 'past', label: 'Past Events' },
];

const EventsCalendar = () => {
    const [events, setEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('upcoming');

    React.useEffect(() => {
        const loadEvents = async () => {
            try {
                const data = await fetchEvents();
                setEvents(data);
            } catch (err) {
                console.error("Error loading events:", err);
            } finally {
                setLoading(false);
            }
        };

        loadEvents();
    }, []);

    const getDay = (dateStr: string) => new Date(dateStr).getDate();
    const getMonth = (dateStr: string) => {
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        return months[new Date(dateStr).getMonth()];
    };

    if (loading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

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
                {events.filter(event => event.Type === activeTab).map((event) => (
                    <div key={event.Id} className="bg-card border border-border rounded-2xl p-6 flex items-start gap-6 hover:shadow-md transition-shadow group">
                        {/* Date Column */}
                        <div className="flex flex-col items-center justify-center min-w-[60px] text-center">
                            <span className="text-3xl font-bold text-foreground">{getDay(event.EventDate)}</span>
                            <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">{getMonth(event.EventDate)}</span>
                        </div>

                        {/* Content Column */}
                        <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-3 flex-wrap">
                                <h3 className="text-xl font-bold text-foreground group-hover:text-[#8B7355] transition-colors">
                                    {event.Title}
                                </h3>
                                <Badge variant="secondary" className={cn("rounded-md border-transparent font-medium", event.CategoryColor || "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400")}>
                                    {event.Category}
                                </Badge>
                            </div>

                            {event.Description && (
                                <p className="text-muted-foreground leading-relaxed max-w-3xl">
                                    {event.Description}
                                </p>
                            )}

                            <div className="flex items-center gap-6 text-sm text-muted-foreground/80">
                                <div className="flex items-center gap-1.5">
                                    <Clock size={16} className="text-[#8B7355]" />
                                    <span>{new Date(event.EventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {event.IsVirtual ? <Globe size={16} className="text-[#8B7355]" /> : <MapPin size={16} className="text-[#8B7355]" />}
                                    <span>{event.Location}</span>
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
                {events.filter(event => event.Type === activeTab).length === 0 && (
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
