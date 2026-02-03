import * as React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { getSP } from './services/sp';

import SfDemo from './components/SfDemo';
import { ISfDemoProps } from './components/ISfDemoProps';

export default class SfDemoWebPart extends BaseClientSideWebPart<any> {
  private _root: Root | null = null;

  public async onInit(): Promise<void> {
    await super.onInit();
    // Initialize PnP JS
    getSP(this.context);
  }

  public render(): void {
    const element: React.ReactElement<ISfDemoProps> = React.createElement(
      SfDemo,
      {
        description: this.properties.description,
        isDarkTheme: this._isDarkTheme(),
        environmentMessage: this._getEnvironmentMessage(),
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        userDisplayName: this.context.pageContext.user.displayName,
        context: this.context
      }
    );

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  protected onDispose(): void {
    if (this._root) {
      this._root.unmount();
    }
  }

  private _isDarkTheme(): boolean {
    return false;
  }

  private _getEnvironmentMessage(): string {
    return 'Welcome to SF Intranet';
  }
}
