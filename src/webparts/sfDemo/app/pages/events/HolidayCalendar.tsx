import * as React from 'react';
import { useState } from 'react';
import { cn } from "@/lib/utils";
import { fetchHolidays, IHoliday } from '@/services/listService';

type HolidayType = 'national' | 'regional' | 'company' | 'optional';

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
    const [holidays, setHolidays] = useState<IHoliday[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState<HolidayType | 'all'>('all');
    const currentYear = new Date().getFullYear();

    React.useEffect(() => {
        const loadHolidays = async () => {
            try {
                const data = await fetchHolidays();
                setHolidays(data);
            } catch (err) {
                console.error("Error loading holidays:", err);
            } finally {
                setLoading(false);
            }
        };

        loadHolidays();
    }, []);

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const getHolidaysByMonth = (monthName: string) => {
        return holidays.filter(h => {
            const date = new Date(h.HolidayDate);
            return months[date.getMonth()] === monthName;
        });
    };

    const typeStyles: Record<HolidayType, string> = {
        national: "bg-[#F5F1E9] dark:bg-orange-900/10",
        regional: "bg-[#F5F1E9] dark:bg-purple-900/10",
        company: "bg-[#8B7355]/20 dark:bg-orange-900/20",
        optional: "bg-[#F5F1E9]/60 dark:bg-slate-900/10",
    };

    const getHolidayStyles = (holiday: IHoliday) => {
        if (holiday.Title === "Company Founders' Day" || holiday.Title === "Daylight Savings Begins") {
            return "bg-[#8B7355] text-white";
        }
        return typeStyles[holiday.Type];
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
                {months.map((month) => {
                    const monthHolidays = getHolidaysByMonth(month);
                    const filteredHolidays = activeFilter === 'all'
                        ? monthHolidays
                        : monthHolidays.filter(h => h.Type === activeFilter);

                    return (
                        <div key={month} className="bg-card border border-border rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-lg text-foreground">{month}</h3>
                            <div className="space-y-3">
                                {filteredHolidays.length > 0 ? (
                                    filteredHolidays.map((holiday) => (
                                        <div
                                            key={holiday.Id}
                                            className={cn(
                                                "p-4 rounded-xl transition-all",
                                                getHolidayStyles(holiday)
                                            )}
                                        >
                                            <p className="font-bold text-sm leading-tight">{holiday.Title}</p>
                                            <p className={cn(
                                                "text-[11px] font-semibold mt-1 uppercase tracking-wide",
                                                (holiday.Title === "Company Founders' Day" || holiday.Title === "Daylight Savings Begins") ? "text-white/80" : "text-muted-foreground"
                                            )}>
                                                {new Date(holiday.HolidayDate).toLocaleDateString('en-NZ', { day: 'numeric', month: 'long' })}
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
