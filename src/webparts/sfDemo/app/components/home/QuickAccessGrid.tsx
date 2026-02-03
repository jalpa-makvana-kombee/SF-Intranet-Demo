import * as React from 'react';
import { IconWrapper } from "@/components/ui/IconWrapper";
import { Bell, Calendar, PartyPopper, Folder, Users, Image as ImageIcon, ClipboardCheck, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const ITEMS = [
    { icon: Bell, label: "Announcements", path: "/announcements" },
    { icon: Calendar, label: "Events", path: "/events", variant: "green" },
    { icon: PartyPopper, label: "Holidays", path: "/holidays", variant: "orange" },
    { icon: Folder, label: "Policies", path: "/policies", variant: "green" },
    { icon: Users, label: "Directory", path: "/directory", variant: "orange" },
    { icon: ImageIcon, label: "Gallery", path: "/gallery" },
    { icon: ClipboardCheck, label: "Surveys", path: "/surveys", variant: "green" },
    { icon: HelpCircle, label: "FAQ", path: "/faq", variant: "purple" },
];

const QuickAccessGrid = () => {
    return (
        <div className="rounded-xl bg-card p-6 border border-border/50 shadow-sm">
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                {ITEMS.map((item) => (
                    <Link key={item.label} to={item.path} className="flex flex-col items-center gap-3 group">
                        <IconWrapper
                            icon={item.icon}
                            variant={item.variant as any || "default"}
                            className="group-hover:scale-110 transition-transform shadow-sm"
                        />
                        <span className="text-xs font-medium text-muted-foreground text-center">{item.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default QuickAccessGrid;
