import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Alert
} from 'react-native';
import { COLORS, GLOBAL_STYLES } from '../theme';
import { 
  ChevronRight, 
  Settings, 
  Bell, 
  RefreshCcw, 
  HelpCircle, 
  Info, 
  LogOut,
  User
} from 'lucide-react-native';

const ProfileScreen = ({ navigation }: any) => {
  const handleLogout = () => {
    Alert.alert('Confirm', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Logout', 
        onPress: () => navigation.replace('Login')
      }
    ]);
  };

  const MenuItem = ({ icon: Icon, title, onPress, isLast = false }: any) => (
    <TouchableOpacity 
      style={[styles.menuItem, isLast && { borderBottomWidth: 0 }]}
      onPress={onPress || (() => Alert.alert('Notice', 'Feature coming soon'))}
    >
      <View style={styles.menuLeft}>
        <Icon size={20} color={title === 'Logout' ? COLORS.error : '#666'} />
        <Text style={[styles.menuText, title === 'Logout' && { color: COLORS.error }]}>{title}</Text>
      </View>
      <ChevronRight size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.userAvatarContainer}>
              <User size={40} color={COLORS.white} />
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName}>Zihan Zhu</Text>
              <Text style={styles.userAccount}>186******33</Text>
            </View>
          </View>
        </View>

        {/* Pet Info Card */}
        <TouchableOpacity 
          style={[GLOBAL_STYLES.card, styles.petCard]}
          onPress={() => Alert.alert('Add Pet', 'Redirecting to add new pet...')}
        >
          <Text style={styles.cardTitle}>My Pets</Text>
          <View style={styles.petItem}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100' }} 
              style={styles.petAvatar}
            />
            <View style={styles.petDetails}>
              <Text style={styles.petName}>Mimi</Text>
              <Text style={styles.petBreed}>British Shorthair</Text>
            </View>
            <ChevronRight size={20} color="#999" />
          </View>
        </TouchableOpacity>

        {/* Function List */}
        <View style={[GLOBAL_STYLES.card, styles.menuCard]}>
          <MenuItem 
            icon={Settings} 
            title="Device Management" 
            onPress={() => navigation.navigate('Connection')}
          />
          <MenuItem icon={Bell} title="Reminders" />
          <MenuItem icon={RefreshCcw} title="Data Sync" />
          <MenuItem icon={HelpCircle} title="Help Center" />
          <MenuItem icon={Info} title="About Us" />
          <MenuItem icon={LogOut} title="Logout" onPress={handleLogout} isLast={true} />
        </View>

        <Text style={styles.version}>PetLink v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: COLORS.primary,
    height: 150,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  userDetails: {
    marginLeft: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  userAccount: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: 5,
  },
  petCard: {
    margin: 20,
    marginTop: -20,
    padding: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  petItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  petDetails: {
    flex: 1,
    marginLeft: 15,
  },
  petName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  petBreed: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  menuCard: {
    marginHorizontal: 20,
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 15,
  },
  version: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 20,
    marginBottom: 40,
  },
});

export default ProfileScreen;
