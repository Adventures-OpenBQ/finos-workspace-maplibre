# MapLibre for FINOS Workspace

Add a map to a reference dashboard by connecting a widget definition to a backend that serves geographic records. This repository includes the MapLibre renderer, a runnable two-mode point card, and the original 12-card Maps tab layout from the updated reference build.

![Reference Maps tab on a physical iPad running BDOBB](images/bdobb-reference-ipad.png)

## Run the point card

1. Download the [FINOS plugin ZIP](https://github.com/Adventures-OpenBQ/finos-workspace-maplibre/releases/download/v0.2.2/bdobb-maps-0.2.2-finos.zip). Extract it under your FINOS deployment’s widget-plugins directory so the manifest is at bdobb-maps/0.2.2/plugin.json. Rescan, approve the digest in [version-pin.json](version-pin.json), enable the plugin for the organization, and grant the intended role access.
2. From the repository root run `python3 example/serve.py`. The default address is http://127.0.0.1:8765. If the FINOS API runs in a container, choose a bind address reachable from that container and register the corresponding backend URL in Workspace.
3. Add **Map - Points** to a dashboard. With **Latitude and longitude** selected, the original fixture draws 36 points. Select **City name** to see 22 city matches from the bundled geography.

The [dashboard layout](example/apps.json) selects the widget ID `maps_points`. The [widget definition](example/widgets.json) selects the `map` renderer. Its `data.map` mapping assigns latitude, longitude, label, color and radius to columns in the [synthetic backend response](example/data/coordinates.json). The data backend does not need to render map images.

![Point card verified in FINOS Workspace](images/finos-points.png)

## Full reference tab and shipping cards

The [12-card Maps tab](reference/maps-tab.apps.json) targets the full updated reference backend. It includes regions, flows, density, layers, time, files, external sources and a linked table/map pair. The bundled demo server serves the point card. This FINOS edition supports inline data and package-local geography. External tile and terrain sources require separate host support.

The [two IMF shipping definitions](examples/imf-shipping/widgets.json) show how the renderer also accepts the original port and chokepoint chart responses from an IMF-enabled backend. Each definition keeps the original widget ID and endpoint, sets `data.dataKey` to `chart.content`, and selects the `imf-shipping-map` handle. In staging the saved U.S. port card drew 117 locations, and the chokepoint globe rendered alongside all 28 rows of the original vessel ranking.

## Build

From [source/](source/) with Node 26 and pnpm 10.34.4:

```sh
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm run build
```

The unpacked FINOS package is written to `source/dist/`. Staging verification used FINOS Workspace commit [688a52df](https://github.com/finos-labs/finos-workspace/tree/688a52df34373667332c49eaec304811200412f9), host API 1 and AFM 0.11.

[Download the complete example handoff](https://github.com/Adventures-OpenBQ/finos-workspace-maplibre/releases/download/v0.2.2/reference-maps-maplibre-example.zip). It includes the installable plugin, matching source archive, reference tab, runnable example and screenshots.

## Licenses

The first-party renderer is [AGPL-3.0-only](LICENSE). Reference materials retain their [OpenBB license](reference/LICENSE). The plugin distribution includes third-party notices and the MapLibre license.
