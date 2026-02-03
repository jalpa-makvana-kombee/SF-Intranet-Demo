import * as React from 'react';
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Bell, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchAnnouncements, IAnnouncement } from "@/services/listService";

const LatestUpdates = () => {
    const [announcements, setAnnouncements] = useState<IAnnouncement[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnnouncements()
            .then(data => {
                setAnnouncements(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching announcements:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="rounded-xl bg-card p-6 shadow-sm border border-border h-full animate-pulse">
                <div className="h-4 w-1/3 bg-muted rounded mb-6"></div>
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-4">
                            <div className="h-10 w-10 bg-muted rounded-full"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-3/4 bg-muted rounded"></div>
                                <div className="h-2 w-1/2 bg-muted rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-card p-6 shadow-sm border border-border h-full text-card-foreground">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Latest Updates</h3>
                <Link to="/updates" className="text-sm text-slate-500 hover:text-slate-900 flex items-center gap-1">
                    View all <ArrowRight size={14} />
                </Link>
            </div>

            <div className="space-y-6">
                {announcements.map((item, index) => (
                    <div key={index} className="flex gap-4 group cursor-pointer">
                        <div className="flex-shrink-0">
                            <div className="h-10 w-10 text-primary rounded-full bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                                <Bell size={18} />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-sm font-semibold leading-snug group-hover:text-primary transition-colors">
                                {item.Title}
                            </h4>
                            {item.Body && (
                                <p className="text-xs text-muted-foreground line-clamp-2"
                                    dangerouslySetInnerHTML={{ __html: item.Body }} />
                            )}
                            <div className="flex items-center gap-2 mt-2">
                                <Badge variant="blue">
                                    Announcement
                                </Badge>
                                <span className="text-xs text-slate-400">
                                    {new Date(item.Created).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LatestUpdates;
