import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLE_MAP: Record<string, string> = {
    '/': 'Dashboard',
    '/about/overview': 'Company Overview',
    '/about/journey': 'Our Journey',
    '/about/leadership': 'Leadership Messages',
    '/about/notices': 'Notices & Circulars',
    '/about/news': 'News Archive',
    '/events/calendar': 'Master Calendar',
    '/events/upcoming': 'Upcoming Events',
    '/events/past': 'Past Events',
    '/events/holidays': 'Holiday Calendar',
    '/media/gallery': 'Photo Gallery',
    '/media/videos': 'Video Library',
    '/media/leadership': 'Leadership Videos',
    '/media/assets': 'Brand Assets',
    '/media/downloads': 'Downloads',
    '/people/directory': 'Employee Directory',
    '/people/org-chart': 'Org Chart',
    '/people/awards': 'Awards & Recognition',
    '/people/spotlight': 'Employee Spotlight',
};

export const usePageTitle = () => {
    const location = useLocation();

    useEffect(() => {
        const pageTitle = TITLE_MAP[location.pathname] || 'Intranet Portal';
        document.title = `${pageTitle} | Service Foods`;
    }, [location]);
};
