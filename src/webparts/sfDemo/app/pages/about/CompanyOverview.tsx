import * as React from 'react';
import { Users, MapPin, Package, Building2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
    fetchCompanyProfile,
    fetchCompanyValues,
    fetchJourneyMilestones,
    fetchLeadershipTeam,
    ICompanyProfile,
    ICompanyValue,
    ICompanyJourney,
    ILeadership
} from '@/services/listService';

const CompanyOverview = () => {
    const [profile, setProfile] = React.useState<ICompanyProfile | null>(null);
    const [values, setValues] = React.useState<ICompanyValue[]>([]);
    const [journey, setJourney] = React.useState<ICompanyJourney[]>([]);
    const [leadership, setLeadership] = React.useState<ILeadership[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const [profileData, valuesData, journeyData, leadershipData] = await Promise.all([
                    fetchCompanyProfile(),
                    fetchCompanyValues(),
                    fetchJourneyMilestones(),
                    fetchLeadershipTeam()
                ]);

                if (profileData && profileData.length > 0) {
                    setProfile(profileData[0]);
                }
                setValues(valuesData);
                setJourney(journeyData);
                setLeadership(leadershipData);
            } catch (err) {
                console.error("Error loading company data:", err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    if (loading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    const stats = profile?.Stats ? JSON.parse(profile.Stats) : [
        { label: 'Employees', value: '800+', icon: Users },
        { label: 'Branches Across New Zealand', value: '15+', icon: MapPin },
        { label: 'Products Supplied', value: '14,000+', icon: Package },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                    <Building2 size={24} />
                </div>
                <h1 className="text-2xl font-bold text-foreground">About the Company</h1>
            </div>

            {/* About Service Foods */}
            <div className="rounded-2xl border border-border bg-card p-8">
                <h2 className="text-xl font-bold mb-6">{profile?.Title || 'About Service Foods'}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed max-w-5xl">
                    {profile?.Description ? (
                        <div dangerouslySetInnerHTML={{ __html: profile.Description }} />
                    ) : (
                        <>
                            <p>
                                Founded in 1984, Service Foods is one of New Zealand's leading food service distribution companies.
                                We specialize in supplying high-quality food products to restaurants, cafés, hotels, caterers, and food professionals across the country.
                            </p>
                            <p>
                                With a strong focus on quality, consistency, and service, we work closely with our partners to ensure they receive the best products, on time, every time.
                            </p>
                            <p>
                                From locally sourced produce to imported specialty items, we offer a wide range of food solutions designed to meet the evolving needs of professional kitchens.
                            </p>
                        </>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {stats.map((stat: any, idx: number) => (
                        <div key={idx} className="bg-[#FDF8F3] dark:bg-orange-900/10 rounded-xl p-6 text-center space-y-2">
                            <h3 className="text-3xl font-bold text-[#8B7355]">{stat.value}</h3>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Our Values */}
                <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-8">
                    <h2 className="text-xl font-bold mb-8">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(values.length > 0 ? values : []).map((value, idx) => (
                            <div key={idx} className={cn("p-6 rounded-xl space-y-3", "bg-[#FDF8F3] dark:bg-orange-900/10")}>
                                <h3 className="font-bold text-lg">{value.Title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {value.Description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Our Journey */}
                <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-8">
                    <h2 className="text-xl font-bold mb-8">Our Journey</h2>
                    <div className="relative space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#8B7355]/30">
                        {(journey.length > 0 ? journey : []).map((item, idx) => (
                            <div key={idx} className="relative pl-8 group">
                                <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-white dark:border-slate-900 bg-[#8B7355] z-10" />
                                <div className="space-y-1">
                                    <span className="text-sm font-bold text-[#8B7355]">{item.Year}</span>
                                    <p className="text-sm text-foreground group-hover:text-[#8B7355] transition-colors">{item.Title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Leadership Team */}
            <div className="rounded-2xl border border-border bg-card p-8">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-xl font-bold">Leadership Team</h2>
                    <Button variant="link" className="text-[#8B7355]">View All</Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {(leadership.length > 0 ? leadership : []).map((leader, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center space-y-4">
                            <Avatar className="h-24 w-24 border-4 border-[#FDF8F3] dark:border-orange-900/20">
                                <AvatarImage src={leader.Image} alt={leader.Title} />
                                <AvatarFallback>{leader.Title[0]}</AvatarFallback>
                            </Avatar>
                            <div className="space-y-1">
                                <h4 className="font-bold text-base">{leader.Title}</h4>
                                <p className="text-xs text-muted-foreground font-medium">{leader.Role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CompanyOverview;
