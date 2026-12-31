import https from "node:https";
// Synthetic review fixture. Never executed or connected to any service.
export function sample() {
  return https.request({
    rejectUnauthorized: false,
  });
}
