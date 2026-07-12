import { pingMinIO } from "../backup-handler/minio-client.js";
import { loadBackups, startBackups } from "../backup-handler/minio-uploader.js";
import { publishDirtyPrices } from "../handlers/order/delta.handler.js";
import { ENGINE_CONFIG, initEngineConfig } from "../memory/config/config.js";
import { connectRedis } from "../queue/queue-client.js";

export const initServices = async () => { 
  connectRedis();
  pingMinIO();
  
  await loadBackups().then(()=>{
    startBackups();
  })
  .catch((err)=>{
    console.log(err)
  })
  
  initEngineConfig();
  publishDirtyPrices();
}