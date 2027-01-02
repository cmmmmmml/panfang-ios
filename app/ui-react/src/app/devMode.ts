const DEV_SAVE_KEY = "panfang.devSaveToPhone";

/** 开发者选项：开启后，付费资源下载只保存到手机，不写入设备。 */
export function isDevSaveToPhone() {
  try {
    return localStorage.getItem(DEV_SAVE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setDevSaveToPhone(on: boolean) {
  try {
    localStorage.setItem(DEV_SAVE_KEY, on ? "1" : "0");
  } catch {
    // 隐私模式等场景下忽略存储失败
  }
}

const AFDIAN_SYNC_KEY = "panfang.syncAfdianAccount";

/** 开发者选项：默认关闭。开启后，登录/绑定爱发电时仅把 UID、昵称等必要账号信息同步到用户自己的服务器。 */
export function isAfdianSyncEnabled() {
  try {
    return localStorage.getItem(AFDIAN_SYNC_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAfdianSyncEnabled(on: boolean) {
  try {
    localStorage.setItem(AFDIAN_SYNC_KEY, on ? "1" : "0");
  } catch {
    // 隐私模式等场景下忽略存储失败
  }
}
