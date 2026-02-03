import * as React from 'react';
import { useState } from 'react';
import * as LucideIcons from "lucide-react";
import { FileText, ChevronDown } from "lucide-react";
import { fetchResources, fetchQuickLinks, fetchFAQs, IResource, IQuickLink, IFAQ } from '@/services/listService';

const IconRenderer = ({ iconName, className, size = 16 }: { iconName: string, className?: string, size?: number }) => {
    // @ts-ignore
    const Icon = LucideIcons[iconName] || FileText;
    return <Icon className={className} size={size} />;
};

export const ResourcesWidget = () => {
    const [resources, setResources] = useState<IResource[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadResources = async () => {
            try {
                const data = await fetchResources();
                setResources(data);
            } catch (err) {
                console.error("Error loading resources:", err);
            } finally {
                setLoading(false);
            }
        };
        loadResources();
    }, []);

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Resources</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View all →</span>
            </div>
            <div className="space-y-4">
                {resources.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 cursor-pointer group transition-colors" onClick={() => item.Url && window.open(item.Url, '_blank')}>
                        <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100/50 text-[#8B7355]">
                                <IconRenderer iconName={item.IconName} />
                            </div>
                            <span className="font-medium text-sm">{item.Title}</span>
                        </div>
                        <span className="text-muted-foreground group-hover:text-foreground">›</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const QuickLinksWidget = () => {
    const [links, setLinks] = useState<IQuickLink[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadLinks = async () => {
            try {
                const data = await fetchQuickLinks();
                setLinks(data);
            } catch (err) {
                console.error("Error loading links:", err);
            } finally {
                setLoading(false);
            }
        };
        loadLinks();
    }, []);

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Quick Links</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View all →</span>
            </div>
            <div className="space-y-4">
                {links.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors" onClick={() => item.Url && window.open(item.Url, '_blank')}>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100/50 text-[#8B7355]">
                            <IconRenderer iconName={item.IconName} />
                        </div>
                        <span className="font-medium text-sm">{item.Title}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const FAQWidget = () => {
    const [faqs, setFaqs] = useState<IFAQ[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadFaqs = async () => {
            try {
                const data = await fetchFAQs();
                setFaqs(data);
            } catch (err) {
                console.error("Error loading FAQs:", err);
            } finally {
                setLoading(false);
            }
        };
        loadFaqs();
    }, []);

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">FAQ</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View all →</span>
            </div>
            <div className="space-y-4">
                {faqs.map((item, idx) => (
                    <div key={idx} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between cursor-pointer group">
                            <h4 className="font-semibold text-sm group-hover:text-[#8B7355] transition-colors">{item.Title}</h4>
                            <ChevronDown size={16} className="text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                            {item.Answer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
