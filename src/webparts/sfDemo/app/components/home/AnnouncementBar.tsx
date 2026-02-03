import * as React from 'react';
import { useEffect, useState } from "react";
import { fetchAnnouncements, IAnnouncement } from "@/services/listService";

const AnnouncementBar = () => {
    const [latest, setLatest] = useState<IAnnouncement | null>(null);

    useEffect(() => {
        fetchAnnouncements()
            .then(data => {
                if (data && data.length > 0) {
                    setLatest(data[0]);
                }
            })
            .catch(console.error);
    }, []);

    if (!latest) return null;

    return (
        <div className="flex items-center justify-between rounded-lg bg-[#8B7355] px-4 py-3 text-white mb-6">
            <div className="flex items-center gap-2 text-sm">
                <span className="font-medium">Announcements |</span>
                <span>{latest.Title}</span>
            </div>
            <div className="flex gap-1">
                <div className="h-1 w-1 rounded-full bg-white/50"></div>
                <div className="h-1 w-1 rounded-full bg-white"></div>
                <div className="h-1 w-1 rounded-full bg-white/50"></div>
            </div>
        </div>
    );
};

export default AnnouncementBar;
