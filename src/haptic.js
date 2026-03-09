/** Light haptic feedback (vibration) when supported - mainly Android; iOS Safari does not support navigator.vibrate */
export function haptic() {
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    try {
      navigator.vibrate(10);
    } catch {}
  }
}
