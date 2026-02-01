export interface ISharePointEvent {
  Id: number;
  Title: string;
  EventDate: string;
  EventType1: "Event" | "Holiday";
  HolidayCategory: string;
  IsHoliday: boolean;
}
