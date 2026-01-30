// export const msalConfig = {
//   auth: {
//     clientId: "96342c4e-6485-4e67-9d35-df75bcce7101",
//     authority: "https://login.microsoftonline.com/a81d1bed-4d3a-4d17-84fd-328b73a3fc60",
//     redirectUri: "http://localhost:5173"
//   }
// };

// export const loginRequest = {
//   scopes: ["Sites.Read.All"]
// };

export const msalConfig = {
  auth: {
    clientId: "96342c4e-6485-4e67-9d35-df75bcce7101",
    authority: "https://login.microsoftonline.com/a81d1bed-4d3a-4d17-84fd-328b73a3fc60",
  //  authority: "https://login.microsoftonline.com/common",
    // Works for both local + SharePoint hosted app
    redirectUri: "http://localhost:5173/",
    // redirectUri: window.location.origin + window.location.pathname
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false
  }
};

export const loginRequest = {
  scopes: ["Sites.Read.All"]
};
