import * as React from "react";
import { useEffect, useState } from "react";
import styles from "./HolidayCalendar.module.scss";
import { SPHttpClient, SPHttpClientResponse } from "@microsoft/sp-http";
import { ISharePointEvent } from "./ISharePointEvent";

interface IHolidayCalendarProps {
    siteUrl: string;
    spHttpClient: SPHttpClient;
}

const HolidayCalendar: React.FC<IHolidayCalendarProps> = (props) => {
    const [events, setEvents] = useState<ISharePointEvent[]>([]);
    const [filter, setFilter] = useState<string>("All");
    const ALL_MONTHS: string[] = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];
    // ---------------------------
    // Fetch from SharePoint
    // ---------------------------
    const loadHolidays = async (): Promise<void> => {
        const url = `${props.siteUrl}/_api/web/lists(guid'2076a98e-c05c-490b-b174-488e2aa6c722')/items`;
        const response: SPHttpClientResponse =
            await props.spHttpClient.get(url, SPHttpClient.configurations.v1);
debugger
        const data = await response.json();
        const holidays = data.value.filter((x: ISharePointEvent) => x.EventType1 === "Holiday");
        debugger
        setEvents(holidays);
    };

    useEffect(() => {
        loadHolidays();
    }, []);

    // ---------------------------
    // Helpers
    // ---------------------------
    const monthName = (dateStr: string): string =>
        new Date(dateStr).toLocaleString("en-US", { month: "long" });

    const formatDate = (dateStr: string): string => {
        const d = new Date(dateStr);
        return `${d.toLocaleString("en-US", { month: "long" })} ${d.getDate()}`;
    };

    // ---------------------------
    // Group by Month
    // ---------------------------
    const groupedByMonth = (): Record<string, ISharePointEvent[]> => {
        const filtered =
            filter === "All"
                ? events
                : events.filter((e) => e.HolidayCategory === filter);

        return filtered.reduce((acc, event) => {
            const month = monthName(event.EventDate);
            acc[month] = acc[month] || [];
            acc[month].push(event);
            return acc;
        }, {} as Record<string, ISharePointEvent[]>);
    };

    const grouped = groupedByMonth();

    // ---------------------------
    // UI
    // ---------------------------
    return (
        <div className={styles.container}>

            {/* Header */}
            <div className={styles.header}>
                <h2>Holiday Calendar 2026</h2>
                <p>Company holidays and observances</p>
            </div>

            {/* Toolbar */}
            <div className={styles.toolbar}>
                <div className={styles.filters}>
                    {["All", "National", "Company", "Optional", "Regional"].map((f) => (
                        <span
                            key={f}
                            className={`${styles.filter} ${filter === f ? styles.active : ""
                                }`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </span>
                    ))}
                </div>

                <div className={styles.legend}>
                    <span><i className={`${styles.dot} ${styles.national}`} /> National</span>
                    <span><i className={`${styles.dot} ${styles.regional}`} /> Regional</span>
                    <span><i className={`${styles.dot} ${styles.company}`} /> Company</span>
                    <span><i className={`${styles.dot} ${styles.optional}`} /> Optional</span>
                </div>
            </div>

            {/* Grid */}
            <div className={styles.grid}>
                {ALL_MONTHS.map((month) => {
                    const monthEvents = grouped[month] || [];

                    return (
                        <div key={month} className={styles.month}>
                            <div className={styles.monthTitle}>{month}</div>

                            {monthEvents.length === 0 && (
                                <div className={styles.noHolidays}>No Holidays</div>
                            )}

                            {monthEvents.map((event) => {
                                const isDark =
                                    event.HolidayCategory === "Company" ||
                                    event.HolidayCategory === "Regional";

                                return (
                                    <div
                                        key={event.Id}
                                        className={`${styles.holiday} ${isDark ? styles.dark : styles.soft
                                            }`}
                                    >
                                        <div>
                                            <strong>{event.Title}</strong>
                                            <span>{formatDate(event.EventDate)}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HolidayCalendar;