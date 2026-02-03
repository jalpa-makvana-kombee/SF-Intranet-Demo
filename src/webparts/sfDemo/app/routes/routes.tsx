import * as React from 'react';
import { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '@/layouts/AdminLayout';
import ErrorBoundary from '@/components/ErrorBoundary';
import { ISfDemoProps } from '../../components/ISfDemoProps';

// Lazy load pages
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const CompanyOverview = lazy(() => import('@/pages/about/CompanyOverview'));
const EmployeeDirectory = lazy(() => import('@/pages/people/EmployeeDirectory'));
const MediaCenter = lazy(() => import('@/pages/media/MediaCenter'));
const EventsCalendar = lazy(() => import('@/pages/events/EventsCalendar'));
const HolidayCalendar = lazy(() => import('@/pages/events/HolidayCalendar'));
const MasterCalendar = lazy(() => import('@/pages/events/MasterCalendar'));
// const NotFound = lazy(() => import('@/pages/NotFound'));

const PageLoader = () => (
    <div className="flex h-64 w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#8B7355] border-t-transparent"></div>
    </div>
);

export const AppRoutes = (props: ISfDemoProps) => {
    return (
        <Router>
            <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                    <Routes>
                        <Route element={<AdminLayout />}>
                            <Route path="/" element={<Dashboard userDisplayName={props.userDisplayName} />} />
                            <Route path="/about/overview" element={<CompanyOverview />} />
                            <Route path="/events/upcoming" element={<EventsCalendar />} />
                            <Route path="/events/calendar" element={<MasterCalendar />} />
                            <Route path="/events/holidays" element={<HolidayCalendar />} />
                            <Route path="/people/directory" element={<EmployeeDirectory />} />
                            <Route path="/media/gallery" element={<MediaCenter />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Route>
                    </Routes>
                </Suspense>
            </ErrorBoundary>
        </Router>
    );
};
