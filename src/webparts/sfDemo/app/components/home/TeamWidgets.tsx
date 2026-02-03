import * as React from 'react';
import { Button } from "@/components/ui/Button";
import { MessageSquare, Sun, Cloud, CloudRain, CloudSun } from "lucide-react";
import type { ProjectItem, WeatherData } from "./types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";

export const FeedbackWidget = () => {
    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <MessageSquare className="text-[#8B7355]" />
                    <h3 className="text-lg font-bold">Feedback</h3>
                </div>
                <h4 className="font-semibold mb-2">Your feedback matters!</h4>
                <p className="text-sm text-muted-foreground mb-6">
                    It helps improve the work environment and strengthen our company culture.
                </p>
            </div>
            <div className="flex gap-3">
                <Button variant="outline" className="flex-1 border-border">Submit Feedback</Button>
                <Button variant="brand" className="flex-1">Share Your Thoughts</Button>
            </div>
        </div>
    );
};

interface TeamCollaborationWidgetProps {
    items?: ProjectItem[];
}

export const TeamCollaborationWidget = ({ items }: TeamCollaborationWidgetProps) => {
    // Mock Data
    const defaultProjects: ProjectItem[] = [
        {
            title: "Website Redesign",
            description: "Complete overhaul of the corporate website with modern UI/UX",
            status: "Active",
            progress: 65,
            dueDate: "Feb 28",
            members: ["https://i.pravatar.cc/100?img=8", "https://i.pravatar.cc/100?img=5", "https://i.pravatar.cc/100?img=3"]
        },
        {
            title: "Mobile App Launch",
            description: "Employee mobile app for HR services and announcements",
            status: "Active",
            progress: 40,
            dueDate: "Mar 15",
            members: ["https://i.pravatar.cc/100?img=9", "https://i.pravatar.cc/100?img=11"]
        },
        {
            title: "Q1 Marketing Campaign",
            description: "Brand awareness campaign for new product line",
            status: "On Hold",
            progress: 25,
            dueDate: "Jan 31",
            members: ["https://i.pravatar.cc/100?img=4", "https://i.pravatar.cc/100?img=2", "https://i.pravatar.cc/100?img=7"]
        }
    ];

    const data = items || defaultProjects;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'On Hold': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'Completed': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold">Team Collaboration</h3>
                </div>
                <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">View All</span>
            </div>

            <div className="space-y-6">
                {data.map((project, idx) => (
                    <div key={idx} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-sm">{project.title}</h4>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${getStatusColor(project.status)}`}>
                                {project.status}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-3">{project.description}</p>

                        {/* Progress Bar */}
                        <div className="w-full bg-secondary h-1.5 rounded-full mb-2">
                            <div
                                className="bg-[#8B7355] h-1.5 rounded-full"
                                style={{ width: `${project.progress}%` }}
                            ></div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex -space-x-2">
                                {project.members.map((img, i) => (
                                    <Avatar key={i} className="h-6 w-6 border-2 border-background">
                                        <AvatarImage src={img} />
                                        <AvatarFallback>U</AvatarFallback>
                                    </Avatar>
                                ))}
                            </div>
                            <div className="flex gap-3">
                                <span>{project.progress}%</span>
                                <span>Due: {project.dueDate}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

interface WeatherWidgetProps {
    data?: WeatherData;
}

export const WeatherWidget = ({ data }: WeatherWidgetProps) => {
    // Mock Data
    const defaultWeather: WeatherData = {
        location: "San Francisco, CA",
        temp: 68,
        condition: "Partly Cloudy",
        high: 72,
        low: 58,
        humidity: 65,
        forecast: [
            { day: "Mo", icon: CloudSun, high: 72, low: 58 },
            { day: "Tu", icon: Cloud, high: 65, low: 52 },
            { day: "We", icon: CloudSun, high: 70, low: 55 },
            { day: "Th", icon: CloudRain, high: 58, low: 48 },
            { day: "Fr", icon: Cloud, high: 62, low: 50 },
            { day: "Sat", icon: Cloud, high: 62, low: 50 },
            { day: "Su", icon: Cloud, high: 62, low: 50 },
        ]
    };

    const weather = data || defaultWeather;

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Cloud className="text-muted-foreground" />
                    <h3 className="text-lg font-bold">Weather</h3>
                </div>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                    📍 {weather.location}
                </span>
            </div>

            <div className="flex items-center gap-4 mb-2">
                <Sun size={48} className="text-[#8B7355]" />
                <div>
                    <h2 className="text-4xl font-bold">{weather.temp}°F</h2>
                    <p className="text-sm text-muted-foreground">{weather.condition}</p>
                    <p className="text-xs text-muted-foreground">Hi {weather.high}° L {weather.low}° | Humidity: {weather.humidity}%</p>
                </div>
            </div>

            <hr className="my-4 border-border" />

            <div className="flex justify-between">
                {weather.forecast.map((day, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1">
                        <span className="text-xs font-medium text-muted-foreground">{day.day}</span>
                        <day.icon size={16} className="text-foreground" />
                        <span className="text-xs font-semibold">{day.high}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
