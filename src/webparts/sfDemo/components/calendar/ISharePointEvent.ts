export interface ISharePointEvent {
  Id: number;
  Title: string;
  EventDate: string;
  EventType: "Event" | "Holiday";
}