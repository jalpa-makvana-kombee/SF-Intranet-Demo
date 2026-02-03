import * as React from 'react';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { MessageSquare, ThumbsUp } from "lucide-react";
import { fetchCompanyFeed, IFeedItem } from '@/services/listService';

const CompanyFeed = () => {
    const [feed, setFeed] = useState<IFeedItem[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadFeed = async () => {
            try {
                const data = await fetchCompanyFeed();
                setFeed(data);
            } catch (err) {
                console.error("Error loading feed:", err);
            } finally {
                setLoading(false);
            }
        };

        loadFeed();
    }, []);

    const getRelativeTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'just now';
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours}h ago`;
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}d ago`;
    };

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 min-h-[200px] flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Company Feed</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View All</span>
            </div>

            {/* Post Input */}
            <div className="mb-8 flex gap-4 rounded-lg bg-muted/40 p-4">
                <Avatar>
                    <AvatarImage src={`https://outlook.office365.com/owa/service.svc/s/GetPersonaPhoto?email=currentUser@example.com&UA=0&size=HR100x100`} />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Share an update..."
                        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    />
                </div>
            </div>

            {/* Feed Items */}
            <div className="space-y-8">
                {feed.map((item) => (
                    <div key={item.Id} className="flex gap-4">
                        <Avatar>
                            <AvatarImage src={`https://outlook.office365.com/owa/service.svc/s/GetPersonaPhoto?email=${item.Author.EMail}&UA=0&size=HR100x100`} />
                            <AvatarFallback>{item.Author.Title[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                            <div className="flex items-baseline gap-2">
                                <span className="font-bold">{item.Author.Title}</span>
                                <span className="text-xs text-muted-foreground">{getRelativeTime(item.Created)}</span>
                            </div>
                            <p className="text-muted-foreground text-sm">
                                {item.Title}
                            </p>
                            {item.Body && (
                                <p className="text-muted-foreground text-xs opacity-80">
                                    {item.Body}
                                </p>
                            )}
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <button className="flex items-center gap-1 hover:text-blue-600">
                                    <ThumbsUp size={14} /> {item.Likes || 0}
                                </button>
                                <button className="flex items-center gap-1 hover:text-blue-600">
                                    <MessageSquare size={14} /> {item.Comments || 0}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CompanyFeed;
