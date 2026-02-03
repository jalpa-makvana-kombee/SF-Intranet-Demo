import * as React from 'react';
import WelcomeHero from '@/components/home/WelcomeHero';
import LatestUpdates from '@/components/home/LatestUpdates';
import QuickAccessGrid from '@/components/home/QuickAccessGrid';
import NewsSection from '@/components/home/NewsSection';
import CompanyFeed from '@/components/home/CompanyFeed';
import { UpcomingEvents, UpcomingHolidays, PeopleMilestones } from '@/components/home/DashboardWidgets';
import { ResourcesWidget, QuickLinksWidget, FAQWidget } from '@/components/home/ResourceWidgets';
import { FeedbackWidget, TeamCollaborationWidget, WeatherWidget } from '@/components/home/TeamWidgets';

import AnnouncementBar from '@/components/home/AnnouncementBar';

interface DashboardProps {
    userDisplayName: string;
}

const Dashboard = ({ userDisplayName }: DashboardProps) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Top Section: Hero & Updates */}
            <div className="space-y-6">
                <AnnouncementBar />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <WelcomeHero userDisplayName={userDisplayName} />
                    </div>
                    <div className="lg:col-span-1">
                        <LatestUpdates />
                    </div>
                </div>
            </div>

            {/* Quick Access Icons */}
            <div>
                <QuickAccessGrid />
            </div>

            {/* News Section */}
            <div>
                <NewsSection />
            </div>

            {/* Company Feed */}
            <div>
                <CompanyFeed />
            </div>

            {/* Operational/Dashboard Widgets Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <UpcomingEvents />
                <UpcomingHolidays />
                <PeopleMilestones />
            </div>

            {/* Resource Widgets Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ResourcesWidget />
                <QuickLinksWidget />
                <FAQWidget />
            </div>

            {/* Team & Utility Widgets Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeedbackWidget />
                <TeamCollaborationWidget />
                <WeatherWidget />
            </div>

            {/* Gap for bottom spacing */}
            <div className="h-8"></div>
        </div>
    );
};

export default Dashboard;
