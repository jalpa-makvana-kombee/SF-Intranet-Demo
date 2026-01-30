import * as React from 'react';
import * as ReactDom from 'react-dom';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import SfDemo from './components/SfDemo';
import { ISfDemoProps } from './components/ISfDemoProps';

export default class SfDemoWebPart extends BaseClientSideWebPart<any> {

  public render(): void {
    const element: React.ReactElement<ISfDemoProps> = React.createElement(
      SfDemo,
      {
        context: this.context,
        userDisplayName: this.context.pageContext.user.displayName
      }
    );

    ReactDom.render(element, this.domElement);
  }
}
