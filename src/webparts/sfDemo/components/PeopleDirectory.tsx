import * as React from 'react';
// import { SPFI } from "@pnp/sp";
import { MSGraphClientV3 } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { Persona, PersonaSize, PersonaPresence } from '@fluentui/react/lib/Persona';
import { SearchBox } from '@fluentui/react/lib/SearchBox';
import { Shimmer } from '@fluentui/react/lib/Shimmer';

export interface IPeopleDirectoryProps {
    context: WebPartContext;
}

interface IGraphUser {
    id: string;
    displayName: string;
    mail: string;
    userPrincipalName: string;
}

export const PeopleDirectory: React.FC<IPeopleDirectoryProps> = (props) => {
    const [users, setUsers] = React.useState<IGraphUser[]>([]);
    const [loading, setLoading] = React.useState<boolean>(true);
    const [searchQuery, setSearchQuery] = React.useState<string>("");

    const loadUsers = async (): Promise<void> => {
        try {
            const client: MSGraphClientV3 = await props.context.msGraphClientFactory.getClient("3");
            const response = await client.api('/users')
                .select('id,displayName,mail,userPrincipalName')
                .top(50)
                .get();

            setUsers(response.value);
        } catch (err) {
            console.error("Error loading users from Graph", err);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        // eslint-disable-next-line @typescript-eslint/no-floating-promises
        loadUsers();
    }, []);

    const filteredUsers = users.filter((u: IGraphUser) => {
        const query = searchQuery.toLowerCase();
        return (
            (u.displayName && u.displayName.toLowerCase().includes(query)) ||
            (u.mail && u.mail.toLowerCase().includes(query)) ||
            (u.userPrincipalName && u.userPrincipalName.toLowerCase().includes(query))
        );
    });

    return (
        <div style={{ padding: '20px' }}>
            <h2>👥 People Directory (Azure AD)</h2>
            <p>Find your colleagues across the organization.</p>

            <div style={{ marginBottom: '20px', maxWidth: '400px' }}>
                <SearchBox
                    placeholder="Search by name or email..."
                    onChange={(_, newValue) => setSearchQuery(newValue || "")}
                />
            </div>

            {loading ? (
                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    {[1, 2, 3, 4].map(i => (
                        <Shimmer key={i} width={300} />
                    ))}
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                    {filteredUsers.map((user: IGraphUser) => (
                        <div
                            key={user.id}
                            style={{
                                background: 'white',
                                padding: '15px',
                                borderRadius: '8px',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px'
                            }}
                        >
                            <Persona
                                text={user.displayName}
                                secondaryText={user.mail || user.userPrincipalName}
                                size={PersonaSize.size48}
                                presence={PersonaPresence.none}
                            />
                        </div>
                    ))}

                    {filteredUsers.length === 0 && !loading && (
                        <div>No users found matching your search.</div>
                    )}
                </div>
            )}
        </div>
    );
};
