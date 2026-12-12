import * as Haptics from 'expo-haptics';

// Local offline sound assets
const clickSoundAsset = require('../assets/sounds/click.wav');
const completionSoundAsset = require('../assets/sounds/mashaallah.mp4');

let clickPlayer: any = null;
let completionPlayer: any = null;

async function getPlayer(type: 'click' | 'completion') {
  try {
    const { createAudioPlayer, setAudioModeAsync } = require('expo-audio');
    if (setAudioModeAsync) {
      setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    }
    if (!createAudioPlayer) return null;

    if (type === 'click') {
      if (!clickPlayer) clickPlayer = createAudioPlayer(clickSoundAsset);
      return clickPlayer;
    }
    if (type === 'completion') {
      if (!completionPlayer) {
        try {
          completionPlayer = createAudioPlayer(completionSoundAsset);
        } catch {
          completionPlayer = createAudioPlayer(require('../assets/sounds/completion.wav'));
        }
      }
      return completionPlayer;
    }
    return null;
  } catch {
    return null;
  }
}

export async function playClickSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const player = await getPlayer('click');
    if (player) {
      player.seekTo(0);
      player.play();
    }
  } catch {
    // Graceful fallback
  }
}

export async function playCompletionSound(enabled: boolean = true) {
  if (!enabled) return;
  try {
    const player = await getPlayer('completion');
    if (player) {
      player.seekTo(0);
      player.play();
    }
  } catch {
    // Graceful fallback
  }
}

export async function stopCompletionSound(): Promise<void> {
  try {
    if (completionPlayer) {
      completionPlayer.pause();
      completionPlayer.seekTo(0);
    }
  } catch {
    // Graceful fallback
  }
}

export async function triggerHaptic(type: 'light' | 'medium' | 'success' = 'light', enabled: boolean = true) {
  if (!enabled) return;
  try {
    if (type === 'light') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (type === 'medium') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (type === 'success') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  } catch {
    // Graceful fallback on web or unsupported devices
  }
}
