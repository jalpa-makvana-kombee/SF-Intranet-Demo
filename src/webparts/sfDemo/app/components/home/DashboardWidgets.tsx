import * as React from 'react';
import { Badge } from "@/components/ui/Badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Heart } from "lucide-react";

export const UpcomingEvents = () => {
    const events = [
        { day: "8", month: "JAN", title: "New Product Launch", time: "09:00 | Conference Center" },
        { day: "15", month: "JAN", title: "Delivery Route Expansion", time: "14:00 | Virtual", tag: "Virtual" },
        { day: "28", month: "JAN", title: "Product Tasting Session", time: "08:00 | Mountain Resort" },
        { day: "30", month: "JAN", title: "Chef Collaboration Event", time: "08:00 | Mountain Resort" },
    ];

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Upcoming Events</h3>
                <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-900">View All</span>
            </div>
            <div className="space-y-6">
                {events.map((event, idx) => (
                    <div key={idx} className="flex gap-4">
                        <div className="flex flex-col items-center justify-center rounded-lg bg-orange-50 px-3 py-2 text-center min-w-[50px]">
                            <span className="text-lg font-bold text-[#8B7355]">{event.day}</span>
                            <span className="text-[10px] font-bold uppercase text-[#8B7355]/70">{event.month}</span>
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h4 className="text-sm font-semibold">{event.title}</h4>
                                {event.tag && <Badge variant="green" className="py-0 px-1 text-[10px] h-5">{event.tag}</Badge>}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{event.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const UpcomingHolidays = () => {
    const holidays = [
        { day: "1", month: "JAN", title: "New Year's Day", type: "National" },
        { day: "14", month: "FEB", title: "Valentine's Day", type: "Optional" },
        { day: "16", month: "FEB", title: "Presidents' Day", type: "National" },
        { day: "8", month: "MAR", title: "International Women's Day", type: "Company" },
    ];

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Upcoming Holidays</h3>
                <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-900">View All</span>
            </div>
            <div className="space-y-6">
                {holidays.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                        <div className="flex flex-col items-center justify-center rounded-lg bg-[#8B7355] px-3 py-2 text-center min-w-[50px] text-white">
                            <span className="text-lg font-bold">{item.day}</span>
                            <span className="text-[10px] font-bold uppercase opacity-80">{item.month}</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                            <Badge variant="secondary" className="mt-1 py-0 px-1.5 text-[10px] h-5 text-gray-500 font-normal bg-gray-100">{item.type}</Badge>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const PeopleMilestones = () => {
    const people = [
        { name: "Jessica Thompson", role: "HR Director", date: "Jan 3", left: "353d", img: "https://i.pravatar.cc/100?img=5" },
        { name: "Robert Martinez", role: "Sales Director", date: "Jan 8", left: "358d", img: "https://i.pravatar.cc/100?img=3" },
        { name: "Amanda Lee", role: "Business Analyst", date: "Jan 12", left: "362d", img: "https://i.pravatar.cc/100?img=9" },
    ];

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
                {people.map((person, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={person.img} />
                                <AvatarFallback>{person.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-200">{person.name}</h4>
                                <p className="text-xs text-gray-500 dark:text-slate-400">{person.date} • {person.role}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 font-medium">{person.left}</span>
                            <Heart size={16} className="text-gray-300 cursor-pointer hover:text-red-500" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
