// Copyright 2026 SecretoftheUniverse.com LLC. SPDX-License-Identifier: AGPL-3.0-only
import {isPlotlyFigure} from "./chartShapes";
import {imfShippingMap} from "./imfShippingMap";
import {asRecord} from "./isRecord";

export function shippingInput(data: unknown, definition: unknown): unknown {
  const id = asRecord(definition)?.shippingWidgetId;
  if (id === undefined) return data;
  if (id !== "economy_shipping_port_info_imf_obb_chart" && id !== "economy_shipping_chokepoint_info_imf_obb_chart")
    throw Error("Unknown IMF shipping widget ID. Select the original port or chokepoint widget ID.");
  const figure = isPlotlyFigure(data) ? data : asRecord(asRecord(data)?.chart)?.content;
  const map = imfShippingMap(id, figure);
  if (!map) throw Error(`The response for ${id} does not contain its expected Plotly shipping figure. Supply chart.content or the complete OpenBB response.`);
  return map;
}
