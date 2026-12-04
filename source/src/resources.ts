// Copyright 2026 SecretoftheUniverse.com LLC. SPDX-License-Identifier: AGPL-3.0-only
export type Invoke = (name: string, args: Record<string, unknown>, options?: { signal?: AbortSignal; timeout?: number }) => Promise<[unknown, DataView[]]>;
export const inlineOnly = "This Maps package supports inline data and bundled geography. External map sources and basemaps are unavailable in FINOS Workspace.";

export class PackageResources {
  private readonly controller = new AbortController();
  private readonly urls = new Set<string>();
  constructor(private readonly invoke: Invoke) {}

  async asset(path: string): Promise<ArrayBuffer> {
    const signal = this.controller.signal;
    signal.throwIfAborted();
    const [meta, buffers] = await this.invoke("core:asset:read", {path}, {signal, timeout:9000});
    signal.throwIfAborted();
    if (!meta || typeof meta !== "object" || !Array.isArray(buffers) || buffers.length !== 1 || !(buffers[0] instanceof DataView))
      throw Error("Invalid map package asset");
    const bytes = buffers[0];
    if (bytes.byteLength > 8*1024*1024 || (meta as {size?:unknown}).size !== bytes.byteLength)
      throw Error("Invalid map package asset size");
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  }

  blob(bytes: ArrayBuffer, type: string) {
    this.controller.signal.throwIfAborted();
    const url = URL.createObjectURL(new Blob([bytes], {type}));
    this.urls.add(url);
    return url;
  }

  dispose() {
    this.controller.abort();
    this.urls.forEach(url => URL.revokeObjectURL(url));
    this.urls.clear();
  }
}
