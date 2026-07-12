import type { ConfigType } from "./config.types.js";

export const ENGINE_CONFIG : ConfigType = {
  isEngineInitialised : false
}

//INIT ENGINE CONFIG
export const initEngineConfig = () => {
  ENGINE_CONFIG.isEngineInitialised = true
}

/* 
  ------ LOADING BACKUPS IN MEMORY ------
  ---------------------------------------
*/
export const loadConfig = (configBackup : ConfigType) => {
  Object.assign(ENGINE_CONFIG, configBackup);
}



