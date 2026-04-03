import React from 'react';
import { Text, View } from 'react-native';
import { DEMO_CREDENTIALS } from '../constants/app.constants';
import { homeStyles } from '../styles/home.styles';

interface Props {
  visible: boolean;
}

export default function CredentialsSheet({ visible }: Props) {
  if (!visible) return null;

  return (
    <View style={homeStyles.credentialsBox}>
      <Text style={homeStyles.credentialsText}>
        Usuario inicial: {DEMO_CREDENTIALS.username}
      </Text>
      <Text style={homeStyles.credentialsText}>
        Contraseña inicial: {DEMO_CREDENTIALS.password}
      </Text>
    </View>
  );
}