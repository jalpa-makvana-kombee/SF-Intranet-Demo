import * as React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventContentArg, DayHeaderContentArg } from '@fullcalendar/core';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { fetchEvents, fetchHolidays, IEvent, IHoliday } from '@/services/listService';

interface ICalendarEvent {
    title: string;
    start: string;
    extendedProps: {
        category: 'event' | 'holiday';
    };
}

const MasterCalendar = () => {
    const calendarRef = useRef<FullCalendar>(null);
    const [currentTitle, setCurrentTitle] = useState('');
    const [events, setEvents] = useState<ICalendarEvent[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadCalendarData = async () => {
            try {
                const [eventsData, holidaysData] = await Promise.all([
                    fetchEvents(),
                    fetchHolidays()
                ]);

                const formattedEvents: ICalendarEvent[] = eventsData.map((e: IEvent) => ({
                    title: e.Title,
                    start: e.EventDate,
                    extendedProps: { category: 'event' }
                }));

                const formattedHolidays: ICalendarEvent[] = holidaysData.map((h: IHoliday) => ({
                    title: h.Title,
                    start: h.HolidayDate,
                    extendedProps: { category: 'holiday' }
                }));

                setEvents([...formattedEvents, ...formattedHolidays]);

                // Set initial title after data load or use a small timeout to let calendar initialize
                setTimeout(() => {
                    updateTitle();
                }, 100);
            } catch (err) {
                console.error("Error loading calendar data:", err);
            } finally {
                setLoading(false);
            }
        };

        loadCalendarData();
    }, []);

    const handlePrev = () => {
        calendarRef.current?.getApi().prev();
        updateTitle();
    };

    const handleNext = () => {
        calendarRef.current?.getApi().next();
        updateTitle();
    };

    const handleToday = () => {
        calendarRef.current?.getApi().today();
        updateTitle();
    };

    const updateTitle = () => {
        if (calendarRef.current) {
            setCurrentTitle(calendarRef.current.getApi().view.title);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header section with Custom Toolbar */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-foreground">Master Calendar</h1>
                    <p className="text-muted-foreground font-medium">All events and holidays in one view</p>
                </div>

                <div className="flex items-center gap-4 bg-white dark:bg-card p-1.5 rounded-xl border border-border shadow-sm">
                    <Button variant="ghost" size="sm" onClick={handleToday} className="px-4 font-bold text-[#8B7355]">Today</Button>
                    <div className="flex items-center gap-1 border-l border-r border-border px-2">
                        <Button variant="ghost" size="icon" onClick={handlePrev} className="h-8 w-8 text-muted-foreground">
                            <ChevronLeft size={20} />
                        </Button>
                        <span className="text-sm font-bold min-w-[150px] text-center">
                            {currentTitle || 'Loading...'}
                        </span>
                        <Button variant="ghost" size="icon" onClick={handleNext} className="h-8 w-8 text-muted-foreground">
                            <ChevronRight size={20} />
                        </Button>
                    </div>
                    <div className="flex items-center gap-4 px-4 pr-6">
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-[#8B7355]" />
                            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Holidays</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-[#8B7355]/30" />
                            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Events</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Calendar Container */}
            <div className="bg-card border border-border rounded-3xl overflow-hidden p-6 shadow-sm">
                {loading ? (
                    <div className="flex h-64 w-full items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B7355]"></div>
                    </div>
                ) : (
                    <div className="calendar-container">
                        <FullCalendar
                            ref={calendarRef}
                            plugins={[dayGridPlugin, interactionPlugin]}
                            initialView="dayGridMonth"
                            headerToolbar={false} // Hidden as we share custom toolbar
                            events={events}
                            eventContent={(eventInfo: EventContentArg) => {
                                const isHoliday = eventInfo.event.extendedProps.category === 'holiday';
                                return (
                                    <div className={cn(
                                        "px-2 py-1 rounded-md text-[11px] font-bold truncate transition-all cursor-pointer shadow-sm",
                                        isHoliday
                                            ? "bg-[#8B7355] text-white"
                                            : "bg-[#E5D7C5] text-[#8B7355]"
                                    )}>
                                        {eventInfo.event.title}
                                    </div>
                                );
                            }}
                            dayHeaderContent={(args: DayHeaderContentArg) => {
                                return <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 py-4 block">{args.text}</span>
                            }}
                            height="auto"
                            dayMaxEvents={3}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default MasterCalendar;
