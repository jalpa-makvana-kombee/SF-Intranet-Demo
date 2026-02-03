import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { MessageSquare, ThumbsUp } from "lucide-react";

const CompanyFeed = () => {
    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Company Feed</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View All</span>
            </div>

            {/* Post Input */}
            <div className="mb-8 flex gap-4 rounded-lg bg-muted/40 p-4">
                <Avatar>
                    <AvatarImage src="https://i.pravatar.cc/100?img=12" />
                    <AvatarFallback>KA</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Share an update..."
                        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    />
                </div>
            </div>

            {/* Feed Item */}
            <div className="flex gap-4">
                <Avatar>
                    <AvatarImage src="https://i.pravatar.cc/100?img=59" />
                    <AvatarFallback>SS</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                    <div className="flex items-baseline gap-2">
                        <span className="font-bold">Shripal Shah</span>
                        <span className="text-xs text-muted-foreground">3/6d ago</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                        Fresh produce deliveries completed successfully across all regions today. Thank you for your continued trust.
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <button className="flex items-center gap-1 hover:text-blue-600">
                            <ThumbsUp size={14} /> 24
                        </button>
                        <button className="flex items-center gap-1 hover:text-blue-600">
                            <MessageSquare size={14} /> 5
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyFeed;
