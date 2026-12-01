import { buildScene, transferables, type Params } from "./scene";

self.onmessage = async (event: MessageEvent<{ packed: ArrayBuffer | null; params: Params }>) => {
  try {
    const data = await buildScene(event.data.packed, event.data.params);
    self.postMessage({ data }, { transfer: transferables(data) });
  } catch {
    self.postMessage({ error: true });
  }
};
