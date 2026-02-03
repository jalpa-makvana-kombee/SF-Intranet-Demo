import { getSP } from "../../services/sp";
import "@pnp/sp/presets/all";

export interface IAnnouncement {
    Title: string;
    Body?: string;
    Created: string;
}

export const fetchAnnouncements = async (): Promise<IAnnouncement[]> => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("Announcements").items
        .select("Title", "Body", "Created")
        .orderBy("Created", false)
        .top(5)();
};

export const fetchCompanyFeed = async () => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("CompanyFeed").items
        .select("Title", "Body", "Author/Title", "Author/EMail", "Created")
        .expand("Author")
        .orderBy("Created", false)();
};

export const fetchJourneyMilestones = async () => {
    const sp = getSP();
    return await sp.web.lists.getByTitle("CompanyJourney").items
        .select("Title", "Description", "Year", "Icon")
        .orderBy("Year", true)();
};
