import { useEffect } from 'react';
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from 'expo-audio';
import { RADIO_STREAM_URL } from '../constants/app.constants';

export const useRadioPlayer = () => {
  const player = useAudioPlayer(RADIO_STREAM_URL);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    const configure = async () => {
      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: 'doNotMix',
      });

      player.play();
    };

    configure();
  }, [player]);

  const play = () => player.play();
  const pause = () => player.pause();

  const toggle = () => {
    if (status?.playing) {
      pause();
    } else {
      play();
    }
  };

  return {
    player,
    status,
    play,
    pause,
    toggle,
  };
};