import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  Dimensions,
  Modal,
  TextInput
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { COLORS, GLOBAL_STYLES } from '../theme';
import { ChevronLeft, Plus } from 'lucide-react-native';

const FeederScreen = ({ navigation }: any) => {
  const [food, setFood] = useState(85);
  const [water, setWater] = useState(22);
  const [foodThreshold, setFoodThreshold] = useState(20);
  const [waterThreshold, setWaterThreshold] = useState(20);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeType, setActiveType] = useState<'food' | 'water'>('food');
  const [inputValue, setInputValue] = useState('');

  const ProgressCircle = ({ percentage, type, label }: { percentage: number; type: 'food' | 'water'; label: string }) => {
    const size = 160;
    const strokeWidth = 12;
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const progress = (percentage / 100) * circumference;
    
    // Logic for colors
    let ringColor = type === 'food' ? '#2196F3' : '#4CAF50';
    if (percentage < 20) {
      ringColor = '#ff5252';
    }

    return (
      <View style={styles.circleContainer}>
        <View style={styles.svgWrapper}>
          <Svg width={size} height={size}>
            {/* Background Circle */}
            <Circle
              stroke="#e0e0e0"
              cx={center}
              cy={center}
              r={radius}
              strokeWidth={strokeWidth}
              fill="none"
            />
            {/* Progress Circle */}
            <Circle
              stroke={ringColor}
              cx={center}
              cy={center}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={circumference - progress}
              strokeLinecap="round"
              fill="none"
              transform={`rotate(-90 ${center} ${center})`}
            />
          </Svg>
          <View style={[StyleSheet.absoluteFill, styles.circleContent]}>
            <Text style={styles.percentageText}>{percentage}%</Text>
            <Text style={styles.remainingText}>Remaining</Text>
          </View>
        </View>
        <Text style={styles.circleLabel}>{label}</Text>
      </View>
    );
  };

  const handleAdd = (type: 'food' | 'water') => {
    setActiveType(type);
    setInputValue('');
    setModalVisible(true);
  };

  const confirmAdd = () => {
    const val = parseInt(inputValue);
    if (isNaN(val) || val <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (activeType === 'food') {
      setFood(prev => Math.min(100, prev + val));
    } else {
      setWater(prev => Math.min(100, prev + val));
    }
    setModalVisible(false);
    Alert.alert('Success', `Added ${val}${activeType === 'food' ? 'g' : 'ml'} successfully`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Feeder & Water</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Food Section */}
        <View style={[GLOBAL_STYLES.card, styles.sectionCard]}>
          <Text style={styles.sectionTitle}>Pet Food Storage</Text>
          <View style={styles.row}>
            <ProgressCircle 
              percentage={food} 
              type="food"
              label="Cat Food" 
            />
            <View style={styles.infoCol}>
              <Text style={styles.statusHint}>
                {food < foodThreshold ? 'Level Low' : 'Sufficient'}
              </Text>
              <Text style={styles.usageHint}>Est. usage: {Math.floor(food / 12)} days</Text>
              <TouchableOpacity 
                style={[styles.smallBtn, { backgroundColor: COLORS.primary }]}
                onPress={() => handleAdd('food')}
              >
                <Plus size={16} color="#fff" />
                <Text style={styles.smallBtnText}>Add Food</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.thresholdRow}>
            <Text style={styles.thresholdText}>Alert Threshold: {foodThreshold}%</Text>
            <TouchableOpacity onPress={() => Alert.alert('Settings', 'Threshold settings coming soon')}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Water Section */}
        <View style={[GLOBAL_STYLES.card, styles.sectionCard]}>
          <Text style={styles.sectionTitle}>Water Bowl</Text>
          <View style={styles.row}>
            <ProgressCircle 
              percentage={water} 
              type="water"
              label="Water" 
            />
            <View style={styles.infoCol}>
              <Text style={[styles.statusHint, { color: water < waterThreshold ? COLORS.accent : COLORS.warning }]}>
                {water < waterThreshold ? 'Refill Needed' : 'Normal'}
              </Text>
              <Text style={styles.usageHint}>Est. usage: {Math.floor(water / 15)} days</Text>
              <TouchableOpacity 
                style={[styles.smallBtn, { backgroundColor: COLORS.warning }]}
                onPress={() => handleAdd('water')}
              >
                <Plus size={16} color="#fff" />
                <Text style={styles.smallBtnText}>Add Water</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.thresholdRow}>
            <Text style={styles.thresholdText}>Alert Threshold: {waterThreshold}%</Text>
            <TouchableOpacity onPress={() => Alert.alert('Settings', 'Threshold settings coming soon')}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Add Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add {activeType === 'food' ? 'Food (g)' : 'Water (ml)'}</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter amount"
              keyboardType="numeric"
              value={inputValue}
              onChangeText={setInputValue}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalBtn, styles.cancelBtn]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalBtn, styles.confirmBtn]} 
                onPress={confirmAdd}
              >
                <Text style={styles.confirmBtnText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 56,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backBtn: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 20,
  },
  sectionCard: {
    marginBottom: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleContainer: {
    alignItems: 'center',
    marginRight: 20,
  },
  svgWrapper: {
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center', 
  },
  circleContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  remainingText: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  circleLabel: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  infoCol: {
    flex: 1,
    marginLeft: 30,
  },
  statusHint: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 5,
  },
  usageHint: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  smallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  smallBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  thresholdRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  thresholdText: {
    fontSize: 12,
    color: '#999',
  },
  editText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  modalInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalBtn: {
    flex: 1,
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelBtn: {
    backgroundColor: '#F5F5F5',
  },
  confirmBtn: {
    backgroundColor: COLORS.primary,
  },
  cancelBtnText: {
    color: '#666',
    fontWeight: 'bold',
  },
  confirmBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default FeederScreen;
