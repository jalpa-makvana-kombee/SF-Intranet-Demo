import * as React from 'react';
import { Button } from "@/components/ui/Button";
import { Settings2 } from "lucide-react";

interface WelcomeHeroProps {
    userDisplayName: string;
}

const WelcomeHero = ({ userDisplayName }: WelcomeHeroProps) => {
    return (
        <div className="space-y-6">
            {/* Greeting & Action */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Good morning, {userDisplayName.split(' ')[0]}</h1>
                    <p className="text-muted-foreground">Welcome to your Service Foods Dashboard</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <Settings2 size={16} />
                    Customize
                </Button>
            </div>

            {/* Hero Card */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-lg min-h-[400px] flex items-end">
                {/* Background Image Overlay - Using a placeholder for now */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop")',
                        backgroundBlendMode: 'overlay'
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="relative p-8 max-w-2xl">
                    <h2 className="mb-4 text-3xl font-bold leading-tight">Delivering Quality Food Solutions Across New Zealand</h2>
                    <p className="mb-6 text-lg text-slate-200">
                        From sourcing to delivery, we ensure freshness, consistency, and reliability for professional kitchens.
                    </p>
                    <Button variant="brand" className="rounded-sm border-none text-md font-medium h-auto">
                        Explore Products
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default WelcomeHero;
