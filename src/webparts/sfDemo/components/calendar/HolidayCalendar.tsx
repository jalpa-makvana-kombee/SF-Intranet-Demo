import * as React from "react";
import { useEffect, useState } from "react";
import styles from "./HolidayCalendar.module.scss";
import { ISharePointEvent } from "./ISharePointEvent";
import { SPFI } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

interface IHolidayCalendarProps {
  siteUrl: string;
  sp: SPFI;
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
  // Fetch from SharePoint (PnPjs v3)
  // ---------------------------
  const loadHolidays = async (): Promise<void> => {
    try {
      const items = await props.sp.web.lists
        .getById("2076a98e-c05c-490b-b174-488e2aa6c722")
        .items.select(
          "Id",
          "Title",
          "EventDate",
          "HolidayCategory",
          "EventType1"
        )();

      const holidays = items.filter( (x: ISharePointEvent) => x.EventType1 === "Holiday");

      setEvents(holidays);
    } catch (error) {
      console.error("Error loading holidays:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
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
  // UI (UNCHANGED)
  // ---------------------------
  return (
    <div className={styles.container}>

      <div className={styles.header}>
        <h2>Holiday Calendar 2026</h2>
        <p>Company holidays and observances</p>
      </div>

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