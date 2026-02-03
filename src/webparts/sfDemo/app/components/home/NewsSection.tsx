import * as React from 'react';
import { useState } from 'react';
import { Card, CardFooter, CardHeader } from "@/components/ui/Card";
import { Link } from "react-router-dom";
import { fetchNews, INews } from '@/services/listService';

const NewsSection = () => {
    const [news, setNews] = useState<INews[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadNews = async () => {
            try {
                const data = await fetchNews();
                setNews(data.slice(0, 3)); // Only top 3
            } catch (err) {
                console.error("Error loading news:", err);
            } finally {
                setLoading(false);
            }
        };
        loadNews();
    }, []);

    if (loading) {
        return (
            <div className="space-y-4">
                <div className="h-8 w-48 bg-muted animate-pulse rounded"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="h-72 animate-pulse bg-muted/50"></Card>
                    ))}
                </div>
            </div>
        );
    }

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
                {news.map((item) => (
                    <Card key={item.Id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="relative h-48 overflow-hidden">
                            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-white text-xs font-bold shadow-sm uppercase tracking-wide">
                                {item.Category}
                            </span>
                            <img
                                src={item.Thumbnail || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop"}
                                alt={item.Title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <CardHeader className="p-4 pb-2">
                            <h4 className="font-bold text-card-foreground leading-tight group-hover:text-[#8B7355] transition-colors line-clamp-2">{item.Title}</h4>
                        </CardHeader>
                        <CardFooter className="p-4 pt-0">
                            <p className="text-xs text-slate-500">{new Date(item.Created).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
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
