import * as React from 'react';
import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Input } from "@/components/ui/Input";
import { fetchEmployees, IEmployee } from '@/services/listService';

const EmployeeDirectory = () => {
    const [employees, setEmployees] = useState<IEmployee[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    React.useEffect(() => {
        const loadEmployees = async () => {
            try {
                const data = await fetchEmployees();
                setEmployees(data);
            } catch (err) {
                console.error("Error loading employees:", err);
            } finally {
                setLoading(false);
            }
        };

        loadEmployees();
    }, []);

    const filteredEmployees = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return employees.filter(emp =>
            emp.Title.toLowerCase().includes(query) ||
            emp.Role.toLowerCase().includes(query) ||
            emp.Department.toLowerCase().includes(query)
        );
    }, [employees, searchQuery]);

    if (loading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B7355]"></div>
            </div>
        );
    }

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
                {filteredEmployees.map((emp) => (
                    <div key={emp.Id} className="bg-card border border-border rounded-2xl p-6 flex gap-4 hover:shadow-md transition-shadow">
                        <Avatar className="h-16 w-16 border-2 border-muted">
                            <AvatarImage src={emp.Image} alt={emp.Title} />
                            <AvatarFallback>{emp.Title[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0 space-y-1">
                            <h3 className="font-bold text-lg text-foreground truncate">{emp.Title}</h3>
                            <div className="space-y-0.5">
                                <p className="text-sm font-semibold text-[#8B7355] truncate">{emp.Role}</p>
                                <p className="text-xs text-muted-foreground truncate">{emp.Department}</p>
                            </div>
                            <p className="text-xs text-muted-foreground/80 truncate pt-2">{emp.Email}</p>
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
