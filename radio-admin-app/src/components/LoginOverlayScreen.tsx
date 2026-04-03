import React, { useRef } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { homeStyles } from '../styles/home.styles';

interface Props {
  visible: boolean;
  username: string;
  password: string;
  onChangeUsername: (value: string) => void;
  onChangePassword: (value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
}

export default function LoginOverlayScreen({
  visible,
  username,
  password,
  onChangeUsername,
  onChangePassword,
  onSubmit,
  onClose,
}: Props) {
  const passwordRef = useRef<TextInput>(null);

  if (!visible) return null;

  return (
    <View style={homeStyles.loginScreenOverlay}>
      <View style={homeStyles.loginScreenCard}>
        <Text style={homeStyles.modalTitle}>Login admin</Text>
        <Text style={homeStyles.helperText}>
          Ingresa con un usuario registrado en la API.
        </Text>

        <TextInput
          placeholder="Usuario"
          value={username}
          onChangeText={onChangeUsername}
          style={homeStyles.input}
          autoCapitalize="none"
          returnKeyType="next"
          blurOnSubmit={false}
          onSubmitEditing={() => passwordRef.current?.focus()}
        />

        <TextInput
          ref={passwordRef}
          placeholder="Contraseña"
          value={password}
          onChangeText={onChangePassword}
          style={homeStyles.input}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={onSubmit}
        />

        <View style={homeStyles.row}>
          <Pressable style={homeStyles.primaryButton} onPress={onSubmit}>
            <Text style={homeStyles.primaryButtonText}>Entrar</Text>
          </Pressable>

          <Pressable style={homeStyles.secondaryButton} onPress={onClose}>
            <Text style={homeStyles.secondaryButtonText}>Volver atrás</Text>
          </Pressable>
        </View>

        <View style={homeStyles.loginInfoBox}>
          <Text style={homeStyles.loginInfoTitle}>Credenciales iniciales</Text>
          <Text style={homeStyles.loginInfoText}>Usuario: admin</Text>
          <Text style={homeStyles.loginInfoText}>Contraseña: 123456</Text>
        </View>
      </View>
    </View>
  );
}