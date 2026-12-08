// Dummy app code for the CM-01 sandbox.
export const MAP_MAX_ZOOM = 18;
export const clampZoom = (z) => Math.max(0, Math.min(MAP_MAX_ZOOM, z));
