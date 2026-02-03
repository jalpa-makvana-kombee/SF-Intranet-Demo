import * as React from 'react';
import { useState } from 'react';
import { Video, Image as ImageIcon, FileText, PlayCircle } from 'lucide-react';
import { cn } from "@/lib/utils";
import { fetchMediaItems, IMediaItem } from '@/services/listService';

const TABS = [
    { id: 'photos', label: 'Photo Gallery', icon: ImageIcon },
    { id: 'videos', label: 'Videos', icon: Video },
    { id: 'assets', label: 'Brand Assets', icon: FileText },
];

const MediaCenter = () => {
    const [activeTab, setActiveTab] = useState('photos');
    const [mediaItems, setMediaItems] = useState<IMediaItem[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadMedia = async () => {
            try {
                const data = await fetchMediaItems();
                setMediaItems(data);
            } catch (err) {
                console.error("Error loading gallery:", err);
            } finally {
                setLoading(false);
            }
        };

        loadMedia();
    }, []);

    if (loading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                    <Video size={24} />
                </div>
                <h1 className="text-2xl font-bold text-foreground">Media Center</h1>
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-border">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "pb-4 text-sm font-medium transition-all relative",
                            activeTab === tab.id
                                ? "text-[#8B7355]"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B7355] animate-in slide-in-from-left-full duration-300" />
                        )}
                    </button>
                ))}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mediaItems.filter(item => item.Type === activeTab).map((item) => (
                    <div key={item.Id} className="group cursor-pointer">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                            <img
                                src={item.Thumbnail || 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=800'}
                                alt={item.Title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Photo Count Overlay */}
                            {item.PhotosCount && (
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-100 group-hover:bg-black/40 transition-colors">
                                    <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full flex items-center gap-2 text-sm font-medium">
                                        <ImageIcon size={16} />
                                        <span>{item.PhotosCount} photos</span>
                                    </div>
                                </div>
                            )}

                            {/* Play Icon for Videos (Future) */}
                            {activeTab === 'videos' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center text-[#8B7355] shadow-lg transform group-hover:scale-110 transition-transform">
                                        <PlayCircle size={32} />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="space-y-1 px-1">
                            <h3 className="font-bold text-lg text-foreground group-hover:text-[#8B7355] transition-colors line-clamp-1">
                                {item.Title}
                            </h3>
                            <p className="text-sm text-muted-foreground font-medium">
                                {new Date(item.PublishDate).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}

                {/* Empty State for other tabs */}
                {mediaItems.filter(item => item.Type === activeTab).length === 0 && (
                    <div className="col-span-full py-20 bg-card border border-dashed border-border rounded-3xl flex flex-col items-center justify-center text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground/50">
                            {activeTab === 'videos' ? <Video size={32} /> : <FileText size={32} />}
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-bold text-xl">No {activeTab} available</h4>
                            <p className="text-muted-foreground max-w-xs">
                                There are currently no items in this category. Please check back later.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MediaCenter;
