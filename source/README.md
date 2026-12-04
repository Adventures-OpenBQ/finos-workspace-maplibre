# Maps for FINOS Workspace

Version 0.2.2 draws inline data with MapLibre GL JS 6.20.0 and local geography. A backend widget can select the `map` visualization type and supply row mappings in `data.map`. For example, `{"lat":"latitude","lon":"longitude","value":"sales","label":"city"}` maps backend columns to point positions, values and names. Other inputs include GeoJSON, region codes, flow endpoints, inline layers and embedded map files. The point and region controls use FINOS state and parameter writes.

For the two IMF shipping charts, select the `imf-shipping-map` type and give the exact original widget ID in its definition. With `dataKey: "chart.content"`, the port configuration is:

```json
{"type":"imf-shipping-map","dataKey":"chart.content","data":{"imf-shipping-map":{"shippingWidgetId":"economy_shipping_port_info_imf_obb_chart"}}}
```

Use `economy_shipping_chokepoint_info_imf_obb_chart` for the chokepoint globe and ranked vessel table. The adapter also accepts a complete OpenBB response with `chart.content` when the backend omits `dataKey`. With no `shippingWidgetId`, the handle accepts normalized inline maps as before. The separate `imf-portwatch-map` handle takes normalized event maps. External tiles, DEMs, remote images, GeoJSON URLs and `data.map.sources` require a resource service that the pinned FINOS host does not offer. Use inline geometries or package-local geography. A content-security policy change is unnecessary.

The renderer reads its verified classic worker and geography index using `core:asset:read`. The manifest requests data reads and parameter and state writes. The frame uses the default FINOS network policy. The bundle contains the upstream MapLibre license, attribution in the map and THIRD_PARTY_NOTICES.txt. First-party source is licensed under AGPL-3.0-only. See licenses/LICENSE and licenses/NOTICE in the package.

This local FINOS staging edition derives from BDOBB commit 9a524d0bf4bda12b221d6fd532053332931cd5d3. The staged source directory contains its source, dependency lock, build and finalization scripts, and local geography inputs. Build with Node 26 and pnpm 10.34.4 by running `pnpm install --frozen-lockfile`, `pnpm run typecheck` and `pnpm run build`. The resulting FINOS package is in `dist/`.
