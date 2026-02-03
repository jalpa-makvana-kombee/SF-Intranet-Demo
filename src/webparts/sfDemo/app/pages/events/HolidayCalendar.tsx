import * as React from 'react';
import { useState } from 'react';
import { cn } from "@/lib/utils";

type HolidayType = 'national' | 'regional' | 'company' | 'optional';

interface Holiday {
    name: string;
    date: string;
    type: HolidayType;
}

interface MonthHolidays {
    month: string;
    holidays: Holiday[];
}

const HOLIDAY_DATA: MonthHolidays[] = [
    {
        month: 'January',
        holidays: [
            { name: "New Year's Day", date: 'January 1', type: 'optional' },
            { name: "Makar Sankranti", date: 'January 14', type: 'regional' },
            { name: "Republic Day", date: 'January 26', type: 'national' },
        ]
    },
    {
        month: 'February',
        holidays: [
            { name: "Vasant Panchami", date: 'February 1', type: 'optional' },
            { name: "Maha Shivaratri", date: 'February 15', type: 'national' },
        ]
    },
    {
        month: 'March',
        holidays: [
            { name: "Holi", date: 'March 4', type: 'national' },
            { name: "Ram Navami", date: 'March 27', type: 'national' },
        ]
    },
    {
        month: 'April',
        holidays: [
            { name: "Eid-ul-Fitr", date: 'April 1', type: 'national' },
            { name: "Ambedkar Jayanti", date: 'April 14', type: 'national' },
            { name: "Good Friday", date: 'April 3', type: 'optional' },
        ]
    },
    {
        month: 'May',
        holidays: [
            { name: "International Workers' Day", date: 'May 1', type: 'company' },
            { name: "Buddha Purnima", date: 'May 1', type: 'optional' },
        ]
    },
    {
        month: 'June',
        holidays: [
            { name: "Eid-ul-Adha (Bakrid)", date: 'June 7', type: 'national' },
        ]
    },
    {
        month: 'July',
        holidays: [
            { name: "Muharram", date: 'July 6', type: 'national' },
        ]
    },
    {
        month: 'August',
        holidays: [
            { name: "Independence Day", date: 'August 15', type: 'national' },
            { name: "Janmashtami", date: 'August 28', type: 'optional' },
        ]
    },
    {
        month: 'September',
        holidays: [
            { name: "Ganesh Chaturthi", date: 'September 15', type: 'regional' },
            { name: "Milad-un-Nabi", date: 'September 5', type: 'optional' },
        ]
    },
    {
        month: 'October',
        holidays: [
            { name: "Gandhi Jayanti", date: 'October 2', type: 'national' },
            { name: "Dussehra", date: 'October 21', type: 'national' },
            { name: "Diwali (Deepavali)", date: 'October 29', type: 'national' },
        ]
    },
    {
        month: 'November',
        holidays: [
            { name: "Guru Nanak Jayanti", date: 'November 24', type: 'national' },
        ]
    },
    {
        month: 'December',
        holidays: [
            { name: "Christmas Day", date: 'December 25', type: 'national' },
        ]
    },
];

const CATEGORIES: { id: HolidayType | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'national', label: 'National' },
    { id: 'company', label: 'Company' },
    { id: 'optional', label: 'Optional' },
];

const LEGEND: { type: HolidayType; label: string; color: string }[] = [
    { type: 'national', label: 'National', color: 'bg-yellow-400' },
    { type: 'regional', label: 'Regional', color: 'bg-purple-500' },
    { type: 'company', label: 'Company', color: 'bg-blue-500' },
    { type: 'optional', label: 'Optional', color: 'bg-slate-400' },
];

const HolidayCalendar = () => {
    const [activeFilter, setActiveFilter] = useState<HolidayType | 'all'>('all');
    const currentYear = new Date().getFullYear();

    const typeStyles: Record<HolidayType, string> = {
        national: "bg-[#F5F1E9] dark:bg-orange-900/10",
        regional: "bg-[#F5F1E9] dark:bg-purple-900/10", // Using similar base from screenshot
        company: "bg-[#8B7355]/20 dark:bg-orange-900/20",
        optional: "bg-[#F5F1E9]/60 dark:bg-slate-900/10",
    };

    // Specific styling for "Company Founders' Day" and "Daylight Savings" to match mockup's darker aesthetic
    const getHolidayStyles = (holiday: Holiday) => {
        if (holiday.name === "Company Founders' Day" || holiday.name === "Daylight Savings Begins") {
            return "bg-[#8B7355] text-white";
        }
        return typeStyles[holiday.type];
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="space-y-1">
                <h1 className="text-3xl font-bold text-foreground">Holiday Calendar {currentYear}</h1>
                <p className="text-muted-foreground font-medium">Company holidays and observances</p>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-card p-4 rounded-xl border border-border">
                {/* Filters */}
                <div className="flex gap-3 overflow-x-auto pb-1 md:pb-0">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveFilter(cat.id)}
                            className={cn(
                                "px-5 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap",
                                activeFilter === cat.id
                                    ? "bg-[#8B7355] text-white shadow-md shadow-orange-900/20"
                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                            )}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Legend */}
                <div className="flex gap-4 items-center flex-wrap">
                    {LEGEND.map((item) => (
                        <div key={item.type} className="flex items-center gap-2">
                            <div className={cn("h-2.5 w-2.5 rounded-full", item.color)} />
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {HOLIDAY_DATA.map((monthData) => {
                    const filteredHolidays = activeFilter === 'all'
                        ? monthData.holidays
                        : monthData.holidays.filter(h => h.type === activeFilter);

                    return (
                        <div key={monthData.month} className="bg-card border border-border rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-lg text-foreground">{monthData.month}</h3>
                            <div className="space-y-3">
                                {filteredHolidays.length > 0 ? (
                                    filteredHolidays.map((holiday, idx) => (
                                        <div
                                            key={idx}
                                            className={cn(
                                                "p-4 rounded-xl transition-all",
                                                getHolidayStyles(holiday)
                                            )}
                                        >
                                            <p className="font-bold text-sm leading-tight">{holiday.name}</p>
                                            <p className={cn(
                                                "text-[11px] font-semibold mt-1 uppercase tracking-wide",
                                                (holiday.name === "Company Founders' Day" || holiday.name === "Daylight Savings Begins") ? "text-white/80" : "text-muted-foreground"
                                            )}>
                                                {holiday.date}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-8 flex flex-col items-center justify-center text-center">
                                        <p className="text-sm font-semibold text-muted-foreground/40 italic">No Holidays</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HolidayCalendar;
