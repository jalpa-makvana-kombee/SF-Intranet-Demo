import { SPFI } from "@pnp/sp";

export interface ISfDemoProps {
  description: string;
  isDarkTheme: boolean;
  environmentMessage: string;
  hasTeamsContext: boolean;
  userDisplayName: string;
  sp: SPFI;   // 👈 ADD THIS
}

