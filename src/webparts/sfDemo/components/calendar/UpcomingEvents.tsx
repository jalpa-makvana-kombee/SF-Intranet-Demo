import * as React from "react";
import { useEffect, useState } from "react";
import styles from "./UpComingEvents.module.scss";
import { SPHttpClient, SPHttpClientResponse } from "@microsoft/sp-http";

interface IUpComingEventsProps {
  siteUrl: string;
  spHttpClient: SPHttpClient;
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
      // const today = new Date().toISOString();
      debugger
      const url =
        `${props.siteUrl}/_api/web/lists(guid'${LIST_GUID}')/items`;
      //  +
      // `?$select=Id,Title,Description,EventDate,EventType,Venue` +
      // `&$filter=EventDate ge datetime'${today}'` +
      // `&$orderby=EventDate asc`;

      const response: SPHttpClientResponse =
        await props.spHttpClient.get(url, SPHttpClient.configurations.v1);

      const data = await response.json();
      debugger

      const today = new Date();
      today.setHours(0, 0, 0, 0); // normalize to start of today

      const mapped: IEvent[] = data.value
        .filter((item: any) => {
          if (item.EventType1 !== "Event") return false;

          const eventDate = new Date(item.EventDate);
          return eventDate >= today; // keep only today + future
        })
        .map((item: any) => ({
          id: item.Id,
          title: item.Title,
          description: item.Description || "",
          eventDate: new Date(item.EventDate),
          eventType: item.EventType1,
          venue: item.Vanue || "—"
        }));
      mapped.sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime());

      setEvents(mapped);
    } catch (error) {
      console.error("Error loading upcoming events", error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // -------------------------
  // DATE FORMATTERS
  // -------------------------
  const formatDay = (date: Date) =>
  date.getDate();

const formatMonth = (date: Date) =>
  date
    .toLocaleString("en-US", { month: "short" })
    .toUpperCase();

const formatTime = (date: Date) =>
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