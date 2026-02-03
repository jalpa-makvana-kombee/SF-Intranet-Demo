import * as React from "react";
import styles from "./MasterCalendar.module.scss";
// import { SPHttpClient, SPHttpClientResponse } from "@microsoft/sp-http";
import { SPFI } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
// import { ISharePointEvent } from "./ISharePointEvent";

interface IEvent {
  date: Date;
  title: string;
  type?: "event" | "holiday";
}

interface IMasterCalendarProps {
  siteUrl: string;
  sp: SPFI;
}
const days: string[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MasterCalendar: React.FC<IMasterCalendarProps> = (props) => {
  const [events, setEvents] = React.useState<IEvent[]>([]);
  const [month, setMonth] = React.useState<number>(0); // January = 0
  const [year, setYear] = React.useState<number>(2026);
  const [selectedDay, setSelectedDay] = React.useState<number>(15);

  const loadEvents = async (): Promise<void> => {
    try {
      const startDate = new Date(year, month, 1).toISOString();
      const endDate = new Date(year, month + 1, 0).toISOString();
debugger
      const items = await props.sp.web.lists
        // .getById("2076a98e-c05c-490b-b174-488e2aa6c722")
        .getByTitle("MasterCalendar")
        .items.select(
          "Id",
          "Title",
          "EventDate",
          "EventType1"
        )
        .filter(`EventDate ge datetime'${startDate}' and EventDate le datetime'${endDate}'`)();

      const mapped: IEvent[] = items.map((item: any) => {
        const eventDate = item.EventDate;

        return {
          date: eventDate,
          title: item.Title,
          type:
            item.EventType1 &&
              item.EventType1.toLowerCase() === "holiday"
              ? "holiday"
              : "event"
        };
      });

      setEvents(mapped);
    } catch (error) {
      console.error("Error loading calendar events", error);
    }
  };

  React.useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    loadEvents(); //Run this method when month or year changes
  }, [month, year]);

  const compoundText = (text: string): string => {
    if (text.length > 30) {
      return text.substring(0, 30) + "...";
    }
    return text;
  };

  const renderEvent = (day: Date): JSX.Element | null => {
    for (let i = 0; i < events.length; i++) {
      const rawDate = events[i].date;
      const evtDate = rawDate instanceof Date ? rawDate : new Date(rawDate);
      if (evtDate.toDateString() === day.toDateString()) {
        const evt = events[i];
        return (
          <div
            className={
              evt.type === "holiday"
                ? `${styles.event} ${styles.holiday}`
                : styles.event
            }
            title={evt.title}
          >
            {compoundText(evt.title)}
          </div>
        );
      }
    }

    return null;
  };

  const renderDays = (): JSX.Element[] => {
    const result: JSX.Element[] = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Add blank cells before day 1
    for (let i = 0; i < firstDayOfMonth; i++) {
      result.push(
        <div key={`empty-${i}`} className={styles.emptyDay} />
      );
    }

    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
      result.push(
        <div
          key={day}
          className={
            day === selectedDay
              ? `${styles.day} ${styles.selected}`
              : styles.day
          }
          onClick={() => setSelectedDay(day)}
        >
          <span className={styles.date}>{day}</span>
          {renderEvent(new Date(year, month, day))}
        </div>
      );
    }

    return result;
  };

  const goPrevMonth = (): void => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const goNextMonth = (): void => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const goToday = (): void => {
    const today = new Date();
    setMonth(today.getMonth());
    setYear(today.getFullYear());
    setSelectedDay(today.getDate());
  };

  const getMonthName = (): string => {
    const names = [
      "January", "February", "March", "April",
      "May", "June", "July", "August",
      "September", "October", "November", "December"
    ];
    return names[month] + " " + year;
  };

  return (
    <div className={styles.calendarContainer}>
      {/* Header */}
      <div className={styles.calendarHeader}>
        <div>
          <h1>Master Calendar</h1>
          <p>All events and holidays in one view</p>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.calendarControls}>
        <button className={styles.todayBtn} onClick={goToday}>
          Today
        </button>

        <div className={styles.monthNavBox}>
          <button className={styles.navBtn} onClick={goPrevMonth}>
            ‹
          </button>
          <span className={styles.monthTitle}>
            {getMonthName()}
          </span>
          <button className={styles.navBtn} onClick={goNextMonth}>
            ›
          </button>
        </div>

        <div className={styles.legend}>
          <span>
            <i className={`${styles.dot} ${styles.eventDot}`} /> Events
          </span>
          <span>
            <i className={`${styles.dot} ${styles.holidayDot}`} /> Holidays
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className={styles.calendarGrid}>
        {days.map((day: string) => (
          <div key={day} className={styles.dayName}>
            {day}
          </div>
        ))}

        {renderDays()}
      </div>
    </div>
  );
};

export default MasterCalendar;