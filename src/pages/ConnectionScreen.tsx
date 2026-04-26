import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList, ActivityIndicator, SafeAreaView, Animated, Platform } from 'react-native';
import { ChevronLeft, Bluetooth } from 'lucide-react-native';
import { COLORS, SIZES, GLOBAL_STYLES } from '../theme';

const ConnectionScreen = ({ navigation }: any) => {
  const [scanning, setScanning] = useState(true);
  const [devices, setDevices] = useState<any[]>([]);
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [connectedId, setConnectedId] = useState<string | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const ViewWithKey = View as any;

  useEffect(() => {
    startScan();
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

  const startScan = () => {
    setScanning(true);
    setDevices([]);
    // Simulate finding multiple devices
    setTimeout(() => {
      setScanning(false);
      setDevices([
        { id: '1', name: 'PetLink-M5Stack-A1', rssi: 5 },
        { id: '2', name: 'PetLink-M5Stack-B4', rssi: 3 },
        { id: '3', name: 'PetLink-SmartFeeder', rssi: 4 },
      ]);
    }, 2000);
  };

  const handleConnect = (id: string) => {
    if (connectingId || connectedId) return;
    
    setConnectingId(id);
    // Simulate connection process with progress
    setTimeout(() => {
      setConnectingId(null);
      setConnectedId(id);
      
      // Auto-navigate after success animation
      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });
      }, 800);
    }, 2000);
  };

  const renderSignalBars = (rssi: number) => {
    return [1, 2, 3, 4, 5].map((i) => (
      <ViewWithKey 
        key={i.toString()} 
        style={[
          styles.signalBar, 
          i <= rssi ? styles.signalActive : styles.signalInactive
        ]} 
      />
    ));
  };

  const renderItem = ({ item }: any) => (
    <View style={GLOBAL_STYLES.card}>
      <View style={styles.deviceItemInner}>
        <View style={styles.deviceInfo}>
          <Bluetooth size={24} color={COLORS.primary} />
          <View style={styles.deviceTextContainer}>
            <Text style={GLOBAL_STYLES.title}>{item.name}</Text>
            <View style={styles.signalContainer}>
              {renderSignalBars(item.rssi)}
            </View>
          </View>
        </View>
        
        <TouchableOpacity 
          style={[
            styles.connectBtnSmall,
            connectedId === item.id && styles.connectedButton
          ]}
          onPress={() => connectedId !== item.id && handleConnect(item.id)}
          disabled={connectingId === item.id || connectedId === item.id}
          activeOpacity={0.7}
        >
          {connectingId === item.id ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={[
              styles.connectButtonText,
              connectedId === item.id && styles.connectedButtonText
            ]}>
              {connectingId === item.id ? 'Connecting...' : connectedId === item.id ? 'Connected' : 'Connect'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <ChevronLeft size={24} color={COLORS.textTitle} />
        </TouchableOpacity>
        <Text style={GLOBAL_STYLES.title}>Device Connection</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={GLOBAL_STYLES.container}>
        <View style={styles.scanControl}>
          <Text style={GLOBAL_STYLES.body}>
            {scanning ? 'Scanning for PetLink devices...' : 'Scan Complete'}
          </Text>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity 
              style={[styles.rescanButton, scanning && styles.disabledButton]} 
              onPress={startScan}
              disabled={scanning}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              activeOpacity={1}
            >
              <Text style={GLOBAL_STYLES.buttonText}>Rescan</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>

        <FlatList
          data={devices}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />

        <View style={styles.footer}>
          <Text style={GLOBAL_STYLES.hint}>
            {devices.length > 0 ? `Found ${devices.length} available PetLink devices` : 'No devices found'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    height: SIZES.navHeight,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  scanControl: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rescanButton: {
    width: 100,
    height: 38,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.btnRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  listContent: {
    paddingBottom: 20,
  },
  deviceItemInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceTextContainer: {
    marginLeft: 15,
  },
  signalContainer: {
    flexDirection: 'row',
    marginTop: 4,
    gap: 2,
  },
  signalBar: {
    width: 3,
    height: 10,
    borderRadius: 1,
  },
  signalActive: {
    backgroundColor: COLORS.primary,
  },
  signalInactive: {
    backgroundColor: '#ddd',
  },
  connectBtnSmall: {
    width: 70,
    height: 32,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.btnRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connectedButton: {
    backgroundColor: '#eee',
  },
  connectButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  connectedButtonText: {
    color: COLORS.textHint,
  },
  footer: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ConnectionScreen;
