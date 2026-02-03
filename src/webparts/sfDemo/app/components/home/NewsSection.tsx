import * as React from 'react';
import { Card, CardFooter, CardHeader } from "@/components/ui/Card";
import { Link } from "react-router-dom";

const NEWS_ITEMS = [
    {
        id: 1,
        title: "New Premium Meat Range Now Available",
        date: "Jan 2025",
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=2670&auto=format&fit=crop",
        tag: "Product Update",
        tagVariant: "default"
    },
    {
        id: 2,
        title: "Fresh Seasonal Produce – Now in Stock",
        date: "Feb 2025",
        image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=2670&auto=format&fit=crop",
        tag: "Notice",
        tagVariant: "orange"
    },
    {
        id: 3,
        title: "Sustainable Sourcing Across Our Supply Chain",
        date: "Sustainability Office | 1/01/2025",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop",
        tag: "Announcement",
        tagVariant: "default"
    }
];

const NewsSection = () => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-foreground">Latest From Our Food Service</h3>
                <div className="flex gap-4 text-sm text-muted-foreground">
                    <span className="font-semibold text-[#8B7355] border-b-2 border-[#8B7355] pb-1 cursor-pointer">All</span>
                    <span className="cursor-pointer hover:text-slate-800">Announcements</span>
                    <span className="cursor-pointer hover:text-slate-800">Articles</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {NEWS_ITEMS.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="relative h-48 overflow-hidden">
                            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-white text-xs font-bold shadow-sm uppercase tracking-wide">
                                {item.tag}
                            </span>
                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <CardHeader className="p-4 pb-2">
                            <h4 className="font-bold text-card-foreground leading-tight group-hover:text-[#8B7355] transition-colors">{item.title}</h4>
                        </CardHeader>
                        <CardFooter className="p-4 pt-0">
                            <p className="text-xs text-slate-500">{item.date}</p>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="flex justify-center pt-4">
                <Link to="/news" className="inline-flex items-center justify-center rounded-full border border-input bg-background px-6 py-2 text-sm font-medium text-foreground hover:bg-accent/50">
                    View all news
                </Link>
            </div>
        </div>
    );
};

export default NewsSection;
