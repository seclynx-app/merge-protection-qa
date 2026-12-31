// Synthetic QA only. Not invoked, not deployed, no network destination.
import https from "node:https";
function syntheticOnly() {
  https.request({
    rejectUnauthorized: false,
  });
}
