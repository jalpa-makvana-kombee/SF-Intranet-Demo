// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// import SfDemo from './components/SfDemo';
// import { ISfDemoProps } from './components/ISfDemoProps';

// export default class SfDemoWebPart extends BaseClientSideWebPart<any> {

//   public render(): void {
//     const element: React.ReactElement<ISfDemoProps> = React.createElement(
//       SfDemo,
//       {
//         context: this.context,
//         userDisplayName: this.context.pageContext.user.displayName
//       }
//     );

//     ReactDom.render(element, this.domElement);
//   }
// }

import * as React from 'react';
import * as ReactDom from 'react-dom';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import SfDemo from './components/SfDemo';
import { ISfDemoProps } from './components/ISfDemoProps';

// 🔹 PnPjs imports
import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

export default class SfDemoWebPart extends BaseClientSideWebPart<any> {

  // 🔹 Hold SPFI instance
  private _sp!: ReturnType<typeof spfi>;

  protected onInit(): Promise<void> {
    return super.onInit().then(() => {
      this._sp = spfi().using(SPFx(this.context));
    });
  }

  public render(): void {
    const element: React.ReactElement<ISfDemoProps> = React.createElement(
      SfDemo,
      {
        context: this.context,
        userDisplayName: this.context.pageContext.user.displayName,
        sp: this._sp // 🔹 Inject PnP instance into React
      }
    );

    ReactDom.render(element, this.domElement);
  }
}