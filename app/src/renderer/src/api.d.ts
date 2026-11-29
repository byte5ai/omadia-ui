import type { IdariaCanvasApi } from '../../shared/ipc.js';

declare global {
  interface Window {
    idariaCanvas: IdariaCanvasApi;
  }
}
export {};
