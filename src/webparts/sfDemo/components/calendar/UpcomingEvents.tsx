import * as React from "react";
import { useEffect, useState } from "react";
import styles from "./UpComingEvents.module.scss";
// import { SPHttpClient, SPHttpClientResponse } from "@microsoft/sp-http";
import { SPFI } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

interface IUpComingEventsProps {
  siteUrl: string;
  sp: SPFI;
}

interface IEvent {
  id: number;
  title: string;
  description: string;
  eventDate: Date;
  eventType: string;
  venue: string;
}

const LIST_GUID = "2076a98e-c05c-490b-b174-488e2aa6c722";

const UpComingEvents: React.FC<IUpComingEventsProps> = (props) => {
  const [events, setEvents] = useState<IEvent[]>([]);

  // -------------------------
  // FETCH EVENTS
  // -------------------------
  const loadEvents = async (): Promise<void> => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayIso = today.toISOString();

      const items = await props.sp.web.lists
        .getById(LIST_GUID)
        .items.select(
          "Id",
          "Title",
          "Description",
          "EventDate",
          "EventType1",
          "Vanue" // Note: Check if field name is Vanue or Venue. It was Vanue in original code.
        )
        .filter(`EventDate ge datetime'${todayIso}' and EventType1 eq 'Event'`)
        .orderBy("EventDate", true)();

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mapped: IEvent[] = items.map((item: any) => ({
        id: item.Id,
        title: item.Title,
        description: item.Description || "",
        eventDate: new Date(item.EventDate),
        eventType: item.EventType1,
        venue: item.Vanue || "—"
      }));

      setEvents(mapped);
    } catch (error) {
      console.error("Error loading upcoming events", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    loadEvents();
  }, []);

  // -------------------------
  // DATE FORMATTERS
  // -------------------------
  const formatDay = (date: Date): number =>
    date.getDate();

  const formatMonth = (date: Date): string =>
    date
      .toLocaleString("en-US", { month: "short" })
      .toUpperCase();

  const formatTime = (date: Date): string =>
    date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

  return (
    <div className={styles.calendarContainer}>

      {/* Header */}
      <div className={styles.header}>
        <h2>
          <span className={styles.icon}>📅</span>
          Events & Calendar
        </h2>

        <div className={styles.tabs}>
          <span className={`${styles.tab} ${styles.active}`}>
            Upcoming Events
          </span>
          <span className={styles.tab}>Holidays</span>
          <span className={styles.tab}>Past Events</span>
        </div>
      </div>

      {/* Event Cards */}
      {events.map((event) => (
        <div className={styles.eventCard} key={event.id}>

          <div className={styles.dateBox}>
            <div className={styles.date}>
              {formatDay(event.eventDate)}
            </div>
            <div className={styles.month}>
              {formatMonth(event.eventDate)}
            </div>
          </div>

          <div className={styles.eventDetails}>
            <div className={styles.titleRow}>
              <h3>{event.title}</h3>

              {/* <span
                className={`${styles.tag} ${
                  event.eventType.toLowerCase() === "holiday"
                    ? styles.holiday
                    : styles.meeting
                }`}
              >
                {event.eventType}
              </span> */}
            </div>

            <p>{event.description}</p>

            <div className={styles.meta}>
              <span>🕘 {formatTime(event.eventDate)}</span>
              <span>📍 {event.venue}</span>
            </div>
          </div>

          <button className={styles.rsvpBtn}>RSVP</button>
        </div>
      ))}

      {events.length === 0 && (
        <p style={{ textAlign: "center", padding: "20px", opacity: 0.6 }}>
          No upcoming events found
        </p>
      )}
    </div>
  );
};

export default UpComingEvents;