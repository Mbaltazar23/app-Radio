import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { homeStyles } from '../styles/home.styles';

interface Props {
  isPlaying: boolean;
  statusText: string;
  onTogglePlay: () => void;
  children?: React.ReactNode;
}

export default function AudioPlayerCard({
  isPlaying,
  statusText,
  onTogglePlay,
  children,
}: Props) {
  return (
    <View style={homeStyles.card}>
      <Text style={homeStyles.title}>Radio en vivo</Text>
      <Text style={homeStyles.subtitle}>{statusText}</Text>

      <View style={homeStyles.row}>
        <Pressable style={homeStyles.primaryButton} onPress={onTogglePlay}>
          <Text style={homeStyles.primaryButtonText}>
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </Text>
        </Pressable>
      </View>

      {children}
    </View>
  );
}