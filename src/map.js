// Dummy app code for the CM-01 sandbox.
export const MAP_MAX_ZOOM = 20;
export const clampZoom = (z) => (Number.isNaN(z) ? 0 : Math.max(0, Math.min(MAP_MAX_ZOOM, z)));
