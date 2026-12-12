import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { getSetting, setSetting } from './DatabaseService';

export const SAKAN_CHANNEL_ID = 'sakan_daily_reminders';

export const FIXED_REMINDERS = [
  {
    id: 'sakan_morning_0600',
    hour: 6,
    minute: 0,
    timeLabel: '06:00 AM',
    titleAr: 'حان وقت أذكار الصباح',
    bodyEn: 'It is time to read your Morning Adhkar.',
    bodySo: 'Waa waqtigii aad akhrin lahayd Adkaarul Sabaax.',
    route: '/morning-adhkar',
  },
  {
    id: 'sakan_ducoyin_0900',
    hour: 9,
    minute: 0,
    timeLabel: '09:00 AM',
    titleAr: 'حان وقت الدعاء',
    bodyEn: 'Take a moment to read your daily Duas.',
    bodySo: 'Waa waqtigii aad akhrin lahayd ducadaada.',
    route: '/ducoyin',
  },
  {
    id: 'sakan_evening_1700',
    hour: 17,
    minute: 0,
    timeLabel: '05:00 PM',
    titleAr: 'حان وقت أذكار المساء',
    bodyEn: 'It is time to read your Evening Adhkar.',
    bodySo: 'Waa waqtigii aad akhrin lahayd Adkaarul Masaa.',
    route: '/evening-adhkar',
  },
] as const;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function getNotificationPermissionStatus(): Promise<'granted' | 'denied' | 'undetermined'> {
  if (Platform.OS === 'web') return 'denied';
  try {
    const { status } = await Notifications.getPermissionsAsync();
    if (status === 'granted') return 'granted';
    if (status === 'denied') return 'denied';
    return 'undetermined';
  } catch {
    return 'undetermined';
  }
}

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') return false;

  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    if (existingStatus === 'granted') return true;

    // Do not repeatedly prompt if we already asked once
    const alreadyPrompted = await getSetting('notif_permission_prompted', 'false');
    if (alreadyPrompted === 'true' && existingStatus === 'denied') {
      return false;
    }

    await setSetting('notif_permission_prompted', 'true');
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.log('Error requesting notification permissions:', error);
    return false;
  }
}

async function ensureAndroidChannel() {
  if (Platform.OS !== 'android') return;
  try {
    await Notifications.setNotificationChannelAsync(SAKAN_CHANNEL_ID, {
      name: 'Daily Adhkar & Duas',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'sakan_reminder.wav',
      vibrationPattern: [0, 250, 150, 250],
      enableVibrate: true,
    });
  } catch (e) {
    console.log('Channel setup info:', e);
  }
}

export async function scheduleFixedDailyReminders(language: string = 'so'): Promise<boolean> {
  if (Platform.OS === 'web') return false;

  try {
    const granted = await requestNotificationPermissions();
    if (!granted) return false;

    await ensureAndroidChannel();

    // Idempotent: clear previous schedules before re-registering the 3 fixed reminders
    await Notifications.cancelAllScheduledNotificationsAsync();

    for (const rem of FIXED_REMINDERS) {
      const body = language === 'en' ? rem.bodyEn : rem.bodySo;
      await Notifications.scheduleNotificationAsync({
        identifier: rem.id,
        content: {
          title: rem.titleAr,
          body,
          sound: 'sakan_reminder.wav',
          data: { route: rem.route, reminderId: rem.id },
          ...(Platform.OS === 'android' ? { channelId: SAKAN_CHANNEL_ID } : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: rem.hour,
          minute: rem.minute,
        },
      });
    }

    await setSetting('reminders_last_scheduled', new Date().toISOString());
    return true;
  } catch (error) {
    console.log('Error scheduling fixed daily reminders:', error);
    return false;
  }
}

// Legacy exports kept for compatibility
export async function scheduleDailyDhikrReminder(
  _hour: number = 6,
  _minute: number = 0,
  language: string = 'so'
): Promise<string | null> {
  const ok = await scheduleFixedDailyReminders(language);
  return ok ? 'sakan_morning_0600' : null;
}

export async function cancelDailyReminder(): Promise<void> {
  // Fixed reminders are permanent and non-editable
}
