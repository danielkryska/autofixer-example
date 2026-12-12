import * as Haptics from 'expo-haptics';

function fire(promise: Promise<void>): void {
  promise.catch(() => {});
}

/** The only haptic call sites in the app. Missing hardware degrades silently. */
export const haptics = {
  sheetOpen: () =>
    fire(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  sheetClose: () =>
    fire(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  step: () => fire(Haptics.selectionAsync()),
  bar: () => fire(Haptics.selectionAsync()),
  snooze: () =>
    fire(Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
};
