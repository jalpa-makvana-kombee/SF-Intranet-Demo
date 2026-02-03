import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface ISfDemoProps {
  description: string;
  isDarkTheme: boolean;
  environmentMessage: string;
  hasTeamsContext: boolean;
  context: WebPartContext;
  userDisplayName: string;

}
