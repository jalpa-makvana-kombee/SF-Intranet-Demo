---
description: How to run and build the SPFx React project
---

This workflow describes the standard steps to develop, bundle, and package the SharePoint Framework (SPFx) project.

### Prerequisites

Ensure you have the required dependencies installed:
```powershell
npm install
```

### 1. Development Mode

The development mode starts a local web server and opens the SharePoint Workbench.

// turbo
```powershell
npx gulp serve
```

> [!NOTE]
> If you are using a modern version of SPFx, you might need to use `gulp serve --nolocalhost` if you intend to test directly on a SharePoint site.

### 2. Production Build

To create a production-ready bundle and package for deployment, follow these steps:

#### Step A: Bundle for Production
This step minifies the code and prepares assets.
// turbo
```powershell
npx gulp bundle --ship
```

#### Step B: Create Solution Package
This step creates the `.sppkg` file in the `sharepoint/solution` folder.
// turbo
```powershell
npx gulp package-solution --ship
```

### 3. Deployment

1.  Navigate to your SharePoint App Catalog.
2.  Upload the `.sppkg` file located in `sharepoint/solution/`.
3.  Deploy the solution and add the web part to your SharePoint page.
