import * as React from 'react';
import { useState } from 'react';
import { Badge } from "@/components/ui/Badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Heart } from "lucide-react";
import { fetchEvents, fetchHolidays, fetchEmployees, IEvent, IHoliday, IEmployee } from '@/services/listService';

export const UpcomingEvents = () => {
    const [events, setEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadEvents = async () => {
            try {
                const data = await fetchEvents();
                setEvents(data.slice(0, 4)); // Only top 4
            } catch (err) {
                console.error("Error loading events:", err);
            } finally {
                setLoading(false);
            }
        };
        loadEvents();
    }, []);

    const getDayMonth = (dateString: string) => {
        const date = new Date(dateString);
        return {
            day: date.getDate(),
            month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase()
        };
    };

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Upcoming Events</h3>
                <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-900">View All</span>
            </div>
            <div className="space-y-6">
                {events.map((event) => {
                    const { day, month } = getDayMonth(event.EventDate);
                    return (
                        <div key={event.Id} className="flex gap-4">
                            <div className="flex flex-col items-center justify-center rounded-lg bg-orange-50 px-3 py-2 text-center min-w-[50px]">
                                <span className="text-lg font-bold text-[#8B7355]">{day}</span>
                                <span className="text-[10px] font-bold uppercase text-[#8B7355]/70">{month}</span>
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-semibold">{event.Title}</h4>
                                    {event.IsVirtual && <Badge variant="green" className="py-0 px-1 text-[10px] h-5">Virtual</Badge>}
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    {new Date(event.EventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} | {event.Location || 'TBD'}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export const UpcomingHolidays = () => {
    const [holidays, setHolidays] = useState<IHoliday[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadHolidays = async () => {
            try {
                const data = await fetchHolidays();
                setHolidays(data.slice(0, 4));
            } catch (err) {
                console.error("Error loading holidays:", err);
            } finally {
                setLoading(false);
            }
        };
        loadHolidays();
    }, []);

    const getDayMonth = (dateString: string) => {
        const date = new Date(dateString);
        return {
            day: date.getDate(),
            month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase()
        };
    };

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Upcoming Holidays</h3>
                <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-900">View All</span>
            </div>
            <div className="space-y-6">
                {holidays.map((item) => {
                    const { day, month } = getDayMonth(item.HolidayDate);
                    return (
                        <div key={item.Id} className="flex gap-4">
                            <div className="flex flex-col items-center justify-center rounded-lg bg-[#8B7355] px-3 py-2 text-center min-w-[50px] text-white">
                                <span className="text-lg font-bold">{day}</span>
                                <span className="text-[10px] font-bold uppercase opacity-80">{month}</span>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-slate-900">{item.Title}</h4>
                                <Badge variant="secondary" className="mt-1 py-0 px-1.5 text-[10px] h-5 text-gray-500 font-normal bg-gray-100">{item.Type}</Badge>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export const PeopleMilestones = () => {
    const [people, setPeople] = useState<IEmployee[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadMilestones = async () => {
            try {
                const data = await fetchEmployees();
                // Mocking milestone logic: just show first 3 for now as "Recent/Upcoming"
                // In a real scenario, we'd filter by Birthday date
                setPeople(data.slice(0, 3));
            } catch (err) {
                console.error("Error loading milestones:", err);
            } finally {
                setLoading(false);
            }
        };
        loadMilestones();
    }, []);

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">People Milestones</h3>
                <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-900">View All</span>
            </div>

            <div className="flex text-sm border-b border-gray-100 mb-6">
                <span className="pb-2 border-b-2 border-[#8B7355] text-[#8B7355] font-medium mr-4 cursor-pointer">Birthdays</span>
                <span className="pb-2 text-gray-500 hover:text-gray-900 mr-4 cursor-pointer">Anniversaries</span>
                <span className="pb-2 text-gray-500 hover:text-gray-900 cursor-pointer">New Joiners</span>
            </div>

            <div className="space-y-6">
                {people.map((person) => (
                    <div key={person.Id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={person.Image || `https://outlook.office365.com/owa/service.svc/s/GetPersonaPhoto?email=${person.Email}&UA=0&size=HR100x100`} />
                                <AvatarFallback>{person.Title[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-200">{person.Title}</h4>
                                <p className="text-xs text-gray-500 dark:text-slate-400">{person.Department} • {person.Role}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 font-medium">Coming soon</span>
                            <Heart size={16} className="text-gray-300 cursor-pointer hover:text-red-500" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
