import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Animated, SafeAreaView } from 'react-native';
import { Footprints, Bluetooth } from 'lucide-react-native';
import { COLORS, SIZES, GLOBAL_STYLES } from '../theme';

const OnboardingScreen = ({ navigation }: any) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleStart = () => {
    setTimeout(() => {
      navigation.navigate('Connection');
    }, 2000);
  };

  const handleSkip = () => {
    navigation.navigate('Connection');
  };

  return (
    <SafeAreaView style={GLOBAL_STYLES.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.logoContainer}>
          <View style={styles.iconWrapper}>
            <Footprints size={50} color={COLORS.primary} />
            <Bluetooth size={30} color={COLORS.primary} style={styles.subIcon} />
          </View>
        </View>

        <Text style={[GLOBAL_STYLES.title, { fontSize: 32, marginBottom: 10 }]}>PetLink</Text>
        <Text style={[GLOBAL_STYLES.body, { fontSize: 18, marginBottom: 20 }]}>Smart Pet Health Monitoring</Text>
        
        <Text style={[GLOBAL_STYLES.body, styles.description]}>
          Please enable Bluetooth to connect to M5Stack hardware and monitor your pet's health and feeding status in real-time.
        </Text>

        <View style={styles.buttonContainer}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity 
              style={[GLOBAL_STYLES.primaryButton, { width: 140 }]} 
              activeOpacity={1}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              onPress={handleStart}
            >
              <Text style={GLOBAL_STYLES.buttonText}>Enable</Text>
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity 
            style={[styles.secondaryButton, { width: 140 }]} 
            activeOpacity={0.7}
            onPress={handleSkip}
          >
            <Text style={[GLOBAL_STYLES.body, { color: COLORS.textBody, fontWeight: '600' }]}>Later</Text>
          </TouchableOpacity>
        </View>

        <Text style={[GLOBAL_STYLES.hint, styles.footerText]}>Bluetooth is required to use all features</Text>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 15,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  subIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  description: {
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 60,
  },
  secondaryButton: {
    height: 48,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.btnRadius,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    position: 'absolute',
    bottom: 20,
  },
});

export default OnboardingScreen;
