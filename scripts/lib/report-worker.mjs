// Builds the governance report off the dashboard's event loop (a full build takes over a minute).
import { parentPort, workerData } from 'node:worker_threads';
import { buildReport } from './report.mjs';

parentPort.postMessage(buildReport(workerData ?? {}));
