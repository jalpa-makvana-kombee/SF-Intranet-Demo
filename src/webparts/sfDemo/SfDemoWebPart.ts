import * as React from 'react';
import * as ReactDom from 'react-dom';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import SfDemo from './components/SfDemo';
import { ISfDemoProps } from './components/ISfDemoProps';
import { spfi, SPFI } from "@pnp/sp";
import { SPFx } from "@pnp/sp/behaviors/spfx";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

export let sp: SPFI;

export default class SfDemoWebPart extends BaseClientSideWebPart<any> {

  public render(): void {
    const element: React.ReactElement<ISfDemoProps> = React.createElement(
      SfDemo,
      {
        description: this.properties.description,
        isDarkTheme: this._isDarkTheme(),
        environmentMessage: this._getEnvironmentMessage(),
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        context: this.context,
        userDisplayName: this.context.pageContext.user.displayName,
      }
    );

    ReactDom.render(element, this.domElement);
  }
  private _isDarkTheme(): boolean {
    return false;
  }

  private _getEnvironmentMessage(): string {
    return 'Welcome to SF Intranet';
  }

  protected async onInit(): Promise<void> {
    await super.onInit();

    sp = spfi().using(SPFx(this.context));
  }
}
