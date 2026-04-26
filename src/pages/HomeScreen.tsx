import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  Animated,
  Alert,
  Platform
} from 'react-native';
import { 
  Bluetooth, 
  AlertTriangle, 
  Utensils, 
  Thermometer, 
  Droplets,
  RefreshCw,
  Settings,
  ChevronRight,
  List
} from 'lucide-react-native';
import { COLORS, GLOBAL_STYLES } from '../theme';
import { useTemperature } from '../context/TemperatureContext';

const HomeScreen = ({ navigation }: any) => {
  const { temperature, setTemperature, getHealthStatus } = useTemperature();
  const [food, setFood] = useState(85);
  const [water, setWater] = useState(22);
  const [feedingCount, setFeedingCount] = useState(3);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const spinValue = useRef(new Animated.Value(0)).current;
  const tempAnim = useRef(new Animated.Value(1)).current;

  // Mock data update
  useEffect(() => {
    const interval = setInterval(() => {
      const next = temperature + (Math.random() * 0.4 - 0.2);
      setTemperature(next);
      
      // Animate temp jump
      Animated.sequence([
        Animated.timing(tempAnim, { toValue: 1.1, duration: 100, useNativeDriver: true }),
        Animated.spring(tempAnim, { toValue: 1, friction: 3, useNativeDriver: true })
      ]).start();

    }, 10000);

    return () => clearInterval(interval);
  }, [temperature]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    Animated.timing(spinValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true
    }).start(() => {
      spinValue.setValue(0);
      setIsRefreshing(false);
      setFood(Math.floor(Math.random() * 100));
      setWater(Math.floor(Math.random() * 100));
      Alert.alert('Success', 'Data refreshed');
    });
  };

  const handleQuickAction = (action: string) => {
    if (action === 'Manual Feed') {
      Alert.alert('Confirm', 'Are you sure you want to feed 20g manually?', [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm', 
          onPress: () => {
            Alert.alert('Notice', 'Feeding successful');
            setFeedingCount(prev => prev + 1);
          }
        }
      ]);
    } else {
      Alert.alert('Notice', `${action} feature coming soon`);
    }
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const tempStatus = getHealthStatus(temperature);

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Pet Info Section */}
        <View style={styles.petInfoSection}>
          <SafeAreaView>
            <View style={styles.petHeader}>
              <TouchableOpacity style={styles.avatarContainer}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200&auto=format&fit=crop' }} 
                  style={styles.avatar}
                />
              </TouchableOpacity>
              <View style={styles.petDetails}>
                <Text style={styles.petName}>Mimi</Text>
                <Text style={styles.petSub}>British Shorthair</Text>
                <Text style={styles.petStats}>2 Years | 4.5kg</Text>
              </View>
              <TouchableOpacity style={styles.refreshBtn} onPress={handleRefresh}>
                <Animated.View style={{ transform: [{ rotate: spin }] }}>
                  <RefreshCw size={24} color={COLORS.white} />
                </Animated.View>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>

        {/* Device Status Card */}
        <View style={[GLOBAL_STYLES.card, styles.statusCard]}>
          <View style={styles.statusLeft}>
            <Bluetooth size={24} color={COLORS.success} />
            <Text style={styles.statusText}>Connected: PetLink-M5Stack</Text>
          </View>
          <View style={styles.onlineBadge}>
            <Text style={styles.onlineText}>ONLINE</Text>
          </View>
        </View>

        {/* Warning Alert if needed */}
        {water < 20 && (
          <View style={styles.warningAlert}>
            <AlertTriangle size={20} color={COLORS.warning} />
            <Text style={styles.warningText}>Water level low (20%), please refill.</Text>
          </View>
        )}

        {/* Health Banner if abnormal */}
        {tempStatus.level === 'abnormal' && (
          <View style={[styles.warningAlert, { backgroundColor: '#FFEBEE', borderColor: '#ff5252', borderWidth: 1 }]}>
            <AlertTriangle size={20} color="#ff5252" />
            <Text style={[styles.warningText, { color: '#ff5252' }]}>Abnormal body temperature detected!</Text>
          </View>
        )}

        {/* Core Data Cards */}
        <View style={styles.cardGrid}>
          {/* Temperature Card */}
          <TouchableOpacity 
            style={[GLOBAL_STYLES.card, styles.gridItem]}
            onPress={() => navigation.navigate('Health')}
          >
            <View style={[styles.iconBox, { backgroundColor: `${tempStatus.color}15` }]}>
              <Thermometer size={24} color={tempStatus.color} />
            </View>
            <Animated.Text style={[styles.cardValue, { color: tempStatus.color, transform: [{ scale: tempAnim }] }]}>
              {temperature}℃
            </Animated.Text>
            <Text style={styles.cardLabel}>Body Temp</Text>
            <View style={[styles.statusTag, { backgroundColor: tempStatus.color }]}>
              <Text style={styles.statusTagText}>{tempStatus.label}</Text>
            </View>
          </TouchableOpacity>

          {/* Food Card */}
          <TouchableOpacity 
            style={[GLOBAL_STYLES.card, styles.gridItem]}
            onPress={() => navigation.navigate('Feeder')}
          >
            <View style={[styles.iconBox, { backgroundColor: `${COLORS.primary}15` }]}>
              <Utensils size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.cardValue}>{food}%</Text>
            <Text style={styles.cardLabel}>Food Level</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressInner, { width: `${food}%`, backgroundColor: food < 20 ? COLORS.accent : COLORS.primary }]} />
            </View>
          </TouchableOpacity>

          {/* Water Card */}
          <TouchableOpacity 
            style={[GLOBAL_STYLES.card, styles.gridItem]}
            onPress={() => navigation.navigate('Feeder')}
          >
            <View style={[styles.iconBox, { backgroundColor: `${COLORS.warning}15` }]}>
              <Droplets size={24} color={COLORS.warning} />
            </View>
            <Text style={styles.cardValue}>{water}%</Text>
            <Text style={styles.cardLabel}>Water Level</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressInner, { width: `${water}%`, backgroundColor: water < 20 ? COLORS.accent : COLORS.warning }]} />
            </View>
          </TouchableOpacity>

          {/* Feeding Count Card */}
          <TouchableOpacity 
            style={[GLOBAL_STYLES.card, styles.gridItem]}
            onPress={() => navigation.navigate('Records')}
          >
            <View style={[styles.iconBox, { backgroundColor: `${COLORS.secondary}15` }]}>
              <List size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.cardValue}>{feedingCount} Times</Text>
            <Text style={styles.cardLabel}>Today's Feed</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => handleQuickAction('Manual Feed')}>
            <View style={styles.actionIconBox}>
              <Utensils size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Manual Feed</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={handleRefresh}>
            <View style={styles.actionIconBox}>
              <RefreshCw size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Sync Data</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => handleQuickAction('Settings')}>
            <View style={styles.actionIconBox}>
              <Settings size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  petInfoSection: {
    backgroundColor: COLORS.primary,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  petHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  petDetails: {
    flex: 1,
    marginLeft: 20,
  },
  petName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  petSub: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  petStats: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  refreshBtn: {
    padding: 10,
  },
  statusCard: {
    margin: 20,
    marginTop: -10, // Reduced overlap to prevent covering pet info
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 10,
  },
  onlineBadge: {
    backgroundColor: `${COLORS.success}15`,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  onlineText: {
    color: COLORS.success,
    fontSize: 10,
    fontWeight: 'bold',
  },
  warningAlert: {
    backgroundColor: '#FFF3E0',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFE0B2',
  },
  warningText: {
    color: '#E65100',
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '47%',
    marginHorizontal: '1.5%',
    marginBottom: 15,
    padding: 15,
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 13,
    color: '#999',
    marginBottom: 10,
  },
  statusTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusTagText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressInner: {
    height: '100%',
    borderRadius: 3,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  actionBtn: {
    alignItems: 'center',
  },
  actionIconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...GLOBAL_STYLES.card,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: '#666',
  },
});

export default HomeScreen;
