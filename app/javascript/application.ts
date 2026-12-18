import "@hotwired/turbo-rails";
import "@rails/activestorage";
import { registerServiceWorker } from "./pwa/register";
import { session } from "@hotwired/turbo";
import "@rails/actioncable";
import "trix";
import "@rails/actiontext";
import { syncPushSubscription } from "./pwa/push_sync";

import "./controllers/index";

session.drive = false;

registerServiceWorker();
void syncPushSubscription();
