// Copyright 2026 SecretoftheUniverse.com LLC. Licensed under the GNU Affero General Public License, version 3 only.
// SPDX-License-Identifier: AGPL-3.0-only

import { isRecord } from "./isRecord";

export type PlotlyFigure = { data: unknown[]; layout: Record<string, unknown> };

/**
 * Structural recognition, because no widget on this backend declares itself a
 * chart: an `openbb-charting` response is an object with a `data` array and a
 * `layout` object, and that pair is what we key on.
 */
export function isPlotlyFigure(payload: unknown): payload is PlotlyFigure {
  return isRecord(payload) && Array.isArray(payload.data) && isRecord(payload.layout);
}
