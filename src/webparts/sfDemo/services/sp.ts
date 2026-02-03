import { WebPartContext } from "@microsoft/sp-webpart-base";
import { spfi, SPFI, SPFx } from "@pnp/sp";
import "@pnp/sp/presets/all";

let _sp: SPFI | null = null;

export const getSP = (context?: WebPartContext): SPFI => {
    if (context) {
        _sp = spfi().using(SPFx(context));
    }

    if (!_sp) {
        throw new Error("PnP JS not initialized. Please call getSP(context) in the WebPart render method.");
    }

    return _sp;
};
