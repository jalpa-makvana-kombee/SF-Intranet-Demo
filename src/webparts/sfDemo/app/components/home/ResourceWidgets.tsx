
import * as React from 'react';
import { FileText, Lock, Calendar, User, DollarSign, Laptop, Heart, Book, Headphones, ChevronDown } from "lucide-react";
import type { ResourceItem, QuickLinkItem, FAQItem } from "./types";

interface ResourcesWidgetProps {
    items?: ResourceItem[];
}

export const ResourcesWidget = ({ items }: ResourcesWidgetProps) => {
    // Default/Mock Data
    const defaultResources: ResourceItem[] = [
        { icon: FileText, label: "Employee Handbook" },
        { icon: Lock, label: "Information Security Policy" },
        { icon: Calendar, label: "Remote Work Policy" },
    ];

    const data = items || defaultResources;

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Resources</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View all →</span>
            </div>
            <div className="space-y-4">
                {data.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 cursor-pointer group transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100/50 text-[#8B7355]">
                                <item.icon size={16} />
                            </div>
                            <span className="font-medium text-sm">{item.label}</span>
                        </div>
                        <span className="text-muted-foreground group-hover:text-foreground">›</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

interface QuickLinksWidgetProps {
    items?: QuickLinkItem[];
}

export const QuickLinksWidget = ({ items }: QuickLinksWidgetProps) => {
    const defaultLinks: QuickLinkItem[] = [
        { icon: User, label: "HR Portal" },
        { icon: DollarSign, label: "Expense Reports" },
        { icon: Laptop, label: "Learning Hub" },
        { icon: Heart, label: "Benefits Portal" },
        { icon: Book, label: "Company Wiki" },
        { icon: Headphones, label: "IT Support" },
    ];

    const data = items || defaultLinks;

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Quick Links</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View all →</span>
            </div>
            <div className="space-y-4">
                {data.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100/50 text-[#8B7355]">
                            <item.icon size={16} />
                        </div>
                        <span className="font-medium text-sm">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

interface FAQWidgetProps {
    items?: FAQItem[];
}

export const FAQWidget = ({ items }: FAQWidgetProps) => {
    const defaultFaqs: FAQItem[] = [
        { question: "How do I reset my password?", answer: "Visit the IT portal and click 'Forgot Password'..." },
        { question: "Where can I find company policies?", answer: "All policies are available in the Resources section..." },
        { question: "When do we receive Q1 bonuses?", answer: "Q1 bonuses are distributed in April..." },
    ];

    const data = items || defaultFaqs;

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">FAQ</h3>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View all →</span>
            </div>
            <div className="space-y-4">
                {data.map((item, idx) => (
                    <div key={idx} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between cursor-pointer group">
                            <h4 className="font-semibold text-sm group-hover:text-[#8B7355] transition-colors">{item.question}</h4>
                            <ChevronDown size={16} className="text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                            {item.answer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
