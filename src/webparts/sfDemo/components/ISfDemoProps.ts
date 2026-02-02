// // export interface ISfDemoProps {
// //   description: string;
// //   isDarkTheme: boolean;
// //   environmentMessage: string;
// //   hasTeamsContext: boolean;
// //   userDisplayName: string;
// // }
// import { WebPartContext } from "@microsoft/sp-webpart-base";

// export interface ISfDemoProps {
//   userDisplayName: string;
//   context: WebPartContext;
// }


import { SPFI } from "@pnp/sp";

export interface ISfDemoProps {
  context: any;
  userDisplayName: string;
  sp: SPFI;
}