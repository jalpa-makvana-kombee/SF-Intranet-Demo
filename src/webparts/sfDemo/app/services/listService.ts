import { getSP } from "../../services/sp";
import "@pnp/sp/presets/all";

export interface IAnnouncement {
    Title: string;
    Body?: string;
    Created: string;
}

export interface IMediaItem {
    Id: number;
    Title: string;
    Thumbnail?: string;
    PublishDate: string;
    Type: 'photos' | 'videos' | 'assets';
    PhotosCount?: number;
}

export interface ICompanyProfile {
    Title: string;
    Description: string;
    Stats?: string; // JSON string for stats array
}

export interface ICompanyValue {
    Title: string;
    Description: string;
}

export interface ICompanyJourney {
    Title: string;
    Description: string;
    Year: string;
    Icon?: string;
}

export interface ILeadership {
    Title: string; // Name
    Role: string;
    Image?: string;
}

export interface IEmployee {
    Id: number;
    Title: string; // Name
    Role: string;
    Department: string;
    Email: string;
    Image?: string;
}

export interface IEvent {
    Id: number;
    Title: string;
    Description?: string;
    EventDate: string; // Used for Date parsing
    Category: string;
    CategoryColor?: string;
    Location?: string;
    IsVirtual?: boolean;
    Type: 'upcoming' | 'past';
}

export interface IHoliday {
    Id: number;
    Title: string;
    HolidayDate: string;
    Type: 'national' | 'regional' | 'company' | 'optional';
}

export interface IFeedItem {
    Id: number;
    Title: string; // The message
    Body?: string;
    Created: string;
    Author: {
        Title: string;
        EMail: string;
    };
    Likes?: number;
    Comments?: number;
}

export interface IQuickLink {
    Title: string;
    Url: string;
    IconName: string; // Lucide icon name
}

export interface IResource {
    Title: string;
    Url: string;
    IconName: string; // Lucide icon name
}

export interface IFAQ {
    Title: string; // Question
    Answer: string;
}

export interface INews {
    Id: number;
    Title: string;
    Body: string;
    Created: string;
    Thumbnail?: string;
    Category: string;
}

export const fetchAnnouncements = async (): Promise<IAnnouncement[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Announcements").items
        .select("Title", "Body", "Created")
        .orderBy("Created", false)
        .top(5)();
};

export const fetchCompanyFeed = async (): Promise<IFeedItem[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("CompanyFeed").items
        .select("Id", "Title", "Body", "Author/Title", "Author/EMail", "Created", "Likes", "Comments")
        .expand("Author")
        .orderBy("Created", false)();
};

export const fetchQuickLinks = async (): Promise<IQuickLink[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("QuickLinks").items
        .select("Title", "Url", "IconName")();
};

export const fetchResources = async (): Promise<IResource[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Resources").items
        .select("Title", "Url", "IconName")();
};

export const fetchFAQs = async (): Promise<IFAQ[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("FAQs").items
        .select("Title", "Answer")();
};

export const fetchNews = async (): Promise<INews[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("News").items
        .select("Id", "Title", "Body", "Created", "Thumbnail", "Category")
        .orderBy("Created", false)();
};

export const fetchJourneyMilestones = async (): Promise<ICompanyJourney[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("CompanyJourney").items
        .select("Title", "Description", "Year", "Icon")
        .orderBy("Year", true)();
};

export const fetchMediaItems = async (): Promise<IMediaItem[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("MediaCenter").items
        .select("Id", "Title", "Thumbnail", "PublishDate", "Type", "PhotosCount")
        .orderBy("PublishDate", false)();
};

export const fetchCompanyProfile = async (): Promise<ICompanyProfile[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("CompanyProfile").items
        .select("Title", "Description", "Stats")();
};

export const fetchCompanyValues = async (): Promise<ICompanyValue[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("CompanyValues").items
        .select("Title", "Description")();
};

export const fetchLeadershipTeam = async (): Promise<ILeadership[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Leadership").items
        .select("Title", "Role", "Image")();
};

export const fetchEmployees = async (): Promise<IEmployee[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Employees").items
        .select("Id", "Title", "Role", "Department", "Email", "Image")
        .orderBy("Title", true)();
};

export const fetchEvents = async (): Promise<IEvent[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Events").items
        .select("Id", "Title", "Description", "EventDate", "Category", "CategoryColor", "Location", "IsVirtual", "Type")
        .orderBy("EventDate", true)();
};

export const fetchHolidays = async (): Promise<IHoliday[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Holidays").items
        .select("Id", "Title", "HolidayDate", "Type")
        .orderBy("HolidayDate", true)();
};
