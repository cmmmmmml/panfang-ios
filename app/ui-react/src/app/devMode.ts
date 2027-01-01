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
