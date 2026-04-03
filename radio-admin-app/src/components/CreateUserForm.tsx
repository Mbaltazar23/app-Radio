import React, { useRef } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { homeStyles } from '../styles/home.styles';

interface Props {
  visible: boolean;
  name: string;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'editor';
  onChangeName: (value: string) => void;
  onChangeUsername: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangePassword: (value: string) => void;
  onChangeRole: (value: 'admin' | 'editor') => void;
  onSubmit: () => void;
}

export default function CreateUserForm({
  visible,
  name,
  username,
  email,
  password,
  role,
  onChangeName,
  onChangeUsername,
  onChangeEmail,
  onChangePassword,
  onChangeRole,
  onSubmit,
}: Props) {
  const usernameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  if (!visible) return null;

  return (
    <View style={homeStyles.adminBox}>
      <Text style={homeStyles.adminTitle}>Crear usuario</Text>
      <Text style={homeStyles.adminText}>
        Completa los datos del nuevo usuario.
      </Text>

      <TextInput
        placeholder="Nombre completo"
        value={name}
        onChangeText={onChangeName}
        style={homeStyles.input}
        returnKeyType="next"
        blurOnSubmit={false}
        onSubmitEditing={() => usernameRef.current?.focus()}
      />

      <TextInput
        ref={usernameRef}
        placeholder="Nombre de usuario"
        value={username}
        onChangeText={onChangeUsername}
        style={homeStyles.input}
        autoCapitalize="none"
        returnKeyType="next"
        blurOnSubmit={false}
        onSubmitEditing={() => emailRef.current?.focus()}
      />

      <TextInput
        ref={emailRef}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={onChangeEmail}
        style={homeStyles.input}
        autoCapitalize="none"
        keyboardType="email-address"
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

      <View style={homeStyles.roleRow}>
        <Pressable
          style={[
            homeStyles.roleButton,
            role === 'editor' && homeStyles.roleButtonActive,
          ]}
          onPress={() => onChangeRole('editor')}
        >
          <Text
            style={[
              homeStyles.roleButtonText,
              role === 'editor' && homeStyles.roleButtonTextActive,
            ]}
          >
            Editor
          </Text>
        </Pressable>

        <Pressable
          style={[
            homeStyles.roleButton,
            role === 'admin' && homeStyles.roleButtonActive,
          ]}
          onPress={() => onChangeRole('admin')}
        >
          <Text
            style={[
              homeStyles.roleButtonText,
              role === 'admin' && homeStyles.roleButtonTextActive,
            ]}
          >
            Admin
          </Text>
        </Pressable>
      </View>

      <Pressable style={homeStyles.primaryButton} onPress={onSubmit}>
        <Text style={homeStyles.primaryButtonText}>Guardar usuario</Text>
      </Pressable>
    </View>
  );
}