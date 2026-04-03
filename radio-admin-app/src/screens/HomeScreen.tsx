import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Easing,
  ImageBackground,
  Pressable,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import AudioPlayerCard from '../components/AudioPlayerCard';
import CredentialsSheet from '../components/CredentialsSheet';
import CreateUserForm from '../components/CreateUserForm';
import LoginOverlayScreen from '../components/LoginOverlayScreen';

import { DEFAULT_BACKGROUND_IMAGE, STORAGE_KEYS } from '../constants/app.constants';
import { AuthUserModel } from '../models/auth.model';
import { useRadioPlayer } from '../hooks/useRadioPlayer';
import { authService } from '../services/auth.service';
import { imageService } from '../services/image.service';
import { storageService } from '../services/storage.service';
import { userService } from '../services/user.service';
import { homeStyles } from '../styles/home.styles';

const DRAWER_WIDTH = 280;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const drawerAnimation = useRef(new Animated.Value(0)).current;

  const [backgroundImage, setBackgroundImage] = useState(DEFAULT_BACKGROUND_IMAGE);
  const [user, setUser] = useState<AuthUserModel | null>(null);

  const [loginVisible, setLoginVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [credentialsVisible, setCredentialsVisible] = useState(false);
  const [createUserVisible, setCreateUserVisible] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<'admin' | 'editor'>('editor');

  const { status, toggle } = useRadioPlayer();

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const savedBackground = await storageService.getItem(STORAGE_KEYS.backgroundImage);
        const currentUser = await authService.getCurrentUser();

        if (savedBackground) {
          setBackgroundImage(savedBackground);
        }

        setUser(currentUser);
      } catch (error) {
        setUser(null);
      }
    };

    bootstrap();
  }, []);

  const statusText = useMemo(() => {
    if (!status?.isLoaded) return 'Cargando radio...';
    return status.playing ? 'Reproduciendo en vivo' : 'Pausada';
  }, [status]);

  const openDrawer = useCallback(() => {
    setDrawerVisible(true);

    Animated.timing(drawerAnimation, {
      toValue: 1,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [drawerAnimation]);

  const closeDrawer = useCallback(() => {
    Animated.timing(drawerAnimation, {
      toValue: 0,
      duration: 220,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setDrawerVisible(false);
      }
    });
  }, [drawerAnimation]);

  const resetLoginForm = useCallback(() => {
    setUsername('');
    setPassword('');
  }, []);

  const resetCreateUserForm = useCallback(() => {
    setNewName('');
    setNewUsername('');
    setNewEmail('');
    setNewPassword('');
    setNewRole('editor');
  }, []);

  const openLoginScreen = useCallback(() => {
    setLoginVisible(true);
    closeDrawer();
  }, [closeDrawer]);

  const closeLoginScreen = useCallback(() => {
    setLoginVisible(false);
    resetLoginForm();
  }, [resetLoginForm]);

  const submitLogin = useCallback(async () => {
    try {
      const loggedUser = await authService.login({ username, password });

      setUser(loggedUser);
      setLoginVisible(false);
      resetLoginForm();

      Alert.alert('Éxito', `Bienvenido ${loggedUser.name}`);
    } catch (error: any) {
      Alert.alert('Acceso denegado', error?.message || 'No se pudo iniciar sesión');
    }
  }, [username, password, resetLoginForm]);

  const logoutSession = useCallback(async () => {
    try {
      await authService.logout();
      setUser(null);
      setCreateUserVisible(false);
      resetCreateUserForm();
      closeDrawer();

      Alert.alert('Sesión', 'Sesión cerrada correctamente');
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'No se pudo cerrar sesión');
    }
  }, [resetCreateUserForm, closeDrawer]);

  const uploadBackgroundImage = useCallback(async () => {
    if (!isAuthenticated) {
      Alert.alert('Sesión requerida', 'Debes iniciar sesión para subir una imagen');
      return;
    }

    const imageUri = await imageService.pickImage();

    if (!imageUri) {
      Alert.alert('Aviso', 'No se seleccionó ninguna imagen o faltan permisos');
      return;
    }

    setBackgroundImage(imageUri);
    await storageService.setItem(STORAGE_KEYS.backgroundImage, imageUri);
    closeDrawer();
  }, [isAuthenticated, closeDrawer]);

  const toggleCredentials = useCallback(() => {
    setCredentialsVisible((prev) => !prev);
  }, []);

  const toggleCreateUserPanel = useCallback(() => {
    if (!isAdmin) {
      Alert.alert('No autorizado', 'Solo admin puede crear usuarios');
      return;
    }

    setCreateUserVisible((prev) => !prev);
    closeDrawer();
  }, [isAdmin, closeDrawer]);

  const submitCreateUser = useCallback(async () => {
    if (!isAdmin) {
      Alert.alert('No autorizado', 'Solo un administrador puede crear usuarios');
      return;
    }

    try {
      await userService.createUser({
        name: newName.trim(),
        username: newUsername.trim(),
        email: newEmail.trim() || undefined,
        password: newPassword,
        role: newRole,
        is_active: true,
      });

      Alert.alert('Éxito', 'Usuario creado correctamente');
      resetCreateUserForm();
      setCreateUserVisible(false);
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'No se pudo crear el usuario');
    }
  }, [
    isAdmin,
    newName,
    newUsername,
    newEmail,
    newPassword,
    newRole,
    resetCreateUserForm,
  ]);

  const drawerTranslateX = drawerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-DRAWER_WIDTH, 0],
  });

  const overlayOpacity = drawerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.42],
  });

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={{ uri: backgroundImage }}
        style={homeStyles.background}
        resizeMode="cover"
      >
        <View
          style={[
            homeStyles.overlay,
            {
              paddingTop: insets.top,
              paddingBottom: insets.bottom,
              paddingLeft: Math.max(insets.left, 20),
              paddingRight: Math.max(insets.right, 20),
            },
          ]}
        >
          <Pressable
            style={[homeStyles.cornerMenuButton, { top: insets.top + 10 }]}
            onPress={openDrawer}
          >
            <Text style={homeStyles.cornerMenuButtonText}>☰</Text>
          </Pressable>

          <KeyboardAwareScrollView
            style={homeStyles.container}
            contentContainerStyle={homeStyles.scrollContent}
            enableOnAndroid
            extraScrollHeight={40}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <AudioPlayerCard
              isPlaying={!!status?.playing}
              statusText={statusText}
              onTogglePlay={toggle}
            >
              <CredentialsSheet visible={credentialsVisible} />

              <CreateUserForm
                visible={createUserVisible}
                name={newName}
                username={newUsername}
                email={newEmail}
                password={newPassword}
                role={newRole}
                onChangeName={setNewName}
                onChangeUsername={setNewUsername}
                onChangeEmail={setNewEmail}
                onChangePassword={setNewPassword}
                onChangeRole={setNewRole}
                onSubmit={submitCreateUser}
              />
            </AudioPlayerCard>
          </KeyboardAwareScrollView>
        </View>
      </ImageBackground>

      {drawerVisible && (
        <>
          <Animated.View
            pointerEvents="none"
            style={[
              homeStyles.drawerOverlay,
              {
                opacity: overlayOpacity,
              },
            ]}
          />

          <Pressable style={homeStyles.drawerOverlayTouch} onPress={closeDrawer} />

          <Animated.View
            style={[
              homeStyles.drawerPanel,
              {
                paddingTop: insets.top + 20,
                transform: [{ translateX: drawerTranslateX }],
              },
            ]}
          >
            <Text style={homeStyles.drawerTitle}>Menú</Text>

            {!isAuthenticated ? (
              <Pressable style={homeStyles.drawerItem} onPress={openLoginScreen}>
                <Text style={homeStyles.drawerItemText}>Iniciar sesión</Text>
              </Pressable>
            ) : (
              <Pressable style={homeStyles.drawerItem} onPress={logoutSession}>
                <Text style={homeStyles.drawerItemText}>Cerrar sesión</Text>
              </Pressable>
            )}

            <Pressable style={homeStyles.drawerItem} onPress={toggleCredentials}>
              <Text style={homeStyles.drawerItemText}>Ver credenciales iniciales</Text>
            </Pressable>

            <Pressable style={homeStyles.drawerItem} onPress={uploadBackgroundImage}>
              <Text style={homeStyles.drawerItemText}>Subir imagen</Text>
            </Pressable>

            {isAdmin && (
              <Pressable style={homeStyles.drawerItem} onPress={toggleCreateUserPanel}>
                <Text style={homeStyles.drawerItemText}>Crear usuario</Text>
              </Pressable>
            )}

            <Pressable style={homeStyles.drawerCloseButton} onPress={closeDrawer}>
              <Text style={homeStyles.drawerCloseButtonText}>Cerrar</Text>
            </Pressable>
          </Animated.View>
        </>
      )}

      <LoginOverlayScreen
        visible={loginVisible}
        username={username}
        password={password}
        onChangeUsername={setUsername}
        onChangePassword={setPassword}
        onSubmit={submitLogin}
        onClose={closeLoginScreen}
      />
    </View>
  );
}