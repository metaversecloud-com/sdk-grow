import { Credentials, IDroppedAsset } from "../../types/index.js";
import { DroppedAsset } from "../topiaInit.js";
import { initializeDroppedAssetDataObject } from "./initializeDroppedAssetDataObject.js";

export const getDroppedAsset = async (credentials: Credentials) => {
  try {
    const { assetId, urlSlug } = credentials;

    const droppedAsset = await DroppedAsset.get(assetId, urlSlug, { credentials });
    await initializeDroppedAssetDataObject(droppedAsset as IDroppedAsset);

    if (!droppedAsset) throw "Dropped asset not found";

    await droppedAsset.fetchDataObject();

    return droppedAsset as IDroppedAsset;
  } catch (error) {
    // Rethrow: returning the error made callers destructure droppedAsset.dataObject from undefined (TypeError),
    // logging every failure twice. The calling controller's errorHandler logs it once and answers the request.
    throw error;
  }
};
