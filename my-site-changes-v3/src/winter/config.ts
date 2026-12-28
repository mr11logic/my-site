/** تنظیمات مرکزی لایه زمستانی. با enabled: false کل افکت‌ها حذف می‌شوند. */
export const WINTER = {
  enabled: true,
  snow: true,
  snowCaps: true,
  frost: true,
  lights: true,
  /** تراکم برف: 1 پیش‌فرض، 0.5 خلوت‌تر */
  density: 1,
};
export type WinterConfig = typeof WINTER;
