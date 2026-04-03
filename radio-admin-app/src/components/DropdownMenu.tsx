import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { homeStyles } from '../styles/home.styles';

interface Props {
  visible: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  onLogin: () => void;
  onShowCredentials: () => void;
  onUploadImage: () => void;
  onToggleCreateUser: () => void;
  onLogout: () => void;
}

export default function DropdownMenu({
  visible,
  isAuthenticated,
  isAdmin,
  onLogin,
  onShowCredentials,
  onUploadImage,
  onToggleCreateUser,
  onLogout,
}: Props) {
  if (!visible) return null;

  return (
    <View style={homeStyles.dropdownMenu}>
      {!isAuthenticated ? (
        <Pressable style={homeStyles.dropdownItem} onPress={onLogin}>
          <Text style={homeStyles.dropdownItemText}>Iniciar sesión</Text>
        </Pressable>
      ) : (
        <Pressable style={homeStyles.dropdownItem} onPress={onLogout}>
          <Text style={homeStyles.dropdownItemText}>Cerrar sesión</Text>
        </Pressable>
      )}

      <Pressable style={homeStyles.dropdownItem} onPress={onShowCredentials}>
        <Text style={homeStyles.dropdownItemText}>Ver credenciales iniciales</Text>
      </Pressable>

      <Pressable style={homeStyles.dropdownItem} onPress={onUploadImage}>
        <Text style={homeStyles.dropdownItemText}>Subir imagen</Text>
      </Pressable>

      {isAdmin && (
        <Pressable style={homeStyles.dropdownItem} onPress={onToggleCreateUser}>
          <Text style={homeStyles.dropdownItemText}>Crear usuario</Text>
        </Pressable>
      )}
    </View>
  );
}