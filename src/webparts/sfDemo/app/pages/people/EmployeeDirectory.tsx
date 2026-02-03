import * as React from 'react';
import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Input } from "@/components/ui/Input";

const EMPLOYEES = [
    {
        name: 'Lisa Thompson',
        role: 'Head of Marketing',
        department: 'Marketing',
        email: 'lisa.thompson@servicefoods.co.nz',
        img: 'https://i.pravatar.cc/150?u=lisa'
    },
    {
        name: 'David Park',
        role: 'Chief Financial Officer (CFO)',
        department: 'Finance',
        email: 'david.park@servicefoods.co.nz',
        img: 'https://i.pravatar.cc/150?u=david'
    },
    {
        name: 'Sarah Johnson',
        role: 'Chief Executive Officer (CEO)',
        department: 'Executive',
        email: 'sarah.johnson@servicefoods.co.nz',
        img: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
        name: 'Michael Chen',
        role: 'Chief Technology Officer (CTO)',
        department: 'Technology',
        email: 'michael.chen@servicefoods.co.nz',
        img: 'https://i.pravatar.cc/150?u=michael'
    },
    {
        name: 'Emily Rodriguez',
        role: 'Chief Operations Officer (COO)',
        department: 'Operations',
        email: 'emily.rodriguez@servicefoods.co.nz',
        img: 'https://i.pravatar.cc/150?u=emily'
    },
    {
        name: 'James Wilson',
        role: 'Head of Sales',
        department: 'Sales',
        email: 'james.wilson@servicefoods.co.nz',
        img: 'https://i.pravatar.cc/150?u=james'
    },
];

const EmployeeDirectory = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredEmployees = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return EMPLOYEES.filter(emp =>
            emp.name.toLowerCase().includes(query) ||
            emp.role.toLowerCase().includes(query) ||
            emp.department.toLowerCase().includes(query)
        );
    }, [searchQuery]);

    return (
        <div className="space-y-6 animate-in fade-in duration-500 pb-12">
            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                    className="pl-12 h-14 bg-card border-border rounded-xl text-lg"
                    placeholder="Search by name, department, or role..."
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Employee Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmployees.map((emp, idx) => (
                    <div key={idx} className="bg-card border border-border rounded-2xl p-6 flex gap-4 hover:shadow-md transition-shadow">
                        <Avatar className="h-16 w-16 border-2 border-muted">
                            <AvatarImage src={emp.img} alt={emp.name} />
                            <AvatarFallback>{emp.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0 space-y-1">
                            <h3 className="font-bold text-lg text-foreground truncate">{emp.name}</h3>
                            <div className="space-y-0.5">
                                <p className="text-sm font-semibold text-[#8B7355] truncate">{emp.role}</p>
                                <p className="text-xs text-muted-foreground truncate">{emp.department}</p>
                            </div>
                            <p className="text-xs text-muted-foreground/80 truncate pt-2">{emp.email}</p>
                        </div>
                    </div>
                ))}

                {filteredEmployees.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        No employees found matching "{searchQuery}"
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeDirectory;
