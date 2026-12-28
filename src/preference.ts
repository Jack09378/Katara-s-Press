const key = "katara-press:motion";

export function motionDisabled() {
  try {
    return localStorage.getItem(key) === "off";
  } catch {
    return false;
  }
}

export function saveMotion(disabled: boolean) {
  try {
    localStorage.setItem(key, disabled ? "off" : "on");
  } catch {
    // React still applies the switch for this visit if storage is blocked.
  }
}
