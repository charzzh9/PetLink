import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  Modal
} from 'react-native';
import { COLORS, GLOBAL_STYLES } from '../theme';
import { ChevronLeft, Plus, Utensils, Droplet, Calendar as CalendarIcon } from 'lucide-react-native';
import { Calendar } from 'react-native-calendars';

const RecordsScreen = ({ navigation }: any) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState('2026-04-25');
  
  const generateRandomRecords = (date: string) => {
    const numRecords = Math.floor(Math.random() * 4) + 2; // 2-5 records
    const newRecords = [];
    for (let i = 0; i < numRecords; i++) {
      const isFood = Math.random() > 0.3;
      const hour = Math.floor(Math.random() * 24).toString().padStart(2, '0');
      const minute = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      newRecords.push({
        id: Math.random().toString(36).substr(2, 9),
        type: isFood ? 'food' : 'water',
        time: `${hour}:${minute}`,
        date: date,
        amount: isFood ? `${Math.floor(Math.random() * 40) + 20}g` : `${Math.floor(Math.random() * 30) + 10}ml`,
        level: `${Math.floor(Math.random() * 80) + 10}%`
      });
    }
    return newRecords.sort((a, b) => b.time.localeCompare(a.time));
  };

  const [records, setRecords] = useState([
    { id: '1', type: 'food', time: '14:35', date: '2026-04-25', amount: '40g', level: '85%' },
    { id: '2', type: 'water', time: '12:20', date: '2026-04-25', amount: '30ml', level: '22%' },
    { id: '3', type: 'food', time: '08:15', date: '2026-04-25', amount: '45g', level: '90%' },
    { id: '4', type: 'food', time: '19:00', date: '2026-04-24', amount: '50g', level: '70%' },
    { id: '5', type: 'water', time: '18:30', date: '2026-04-24', amount: '40ml', level: '35%' },
  ]);

  const onDayPress = (day: any) => {
    const dateStr = day.dateString;
    setSelectedDate(dateStr);
    const newRecords = generateRandomRecords(dateStr);
    setRecords(prev => {
      const otherDates = prev.filter(r => r.date !== dateStr);
      return [...otherDates, ...newRecords];
    });
    setShowCalendar(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Confirm', 'Are you sure you want to delete this record?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: () => {
          setRecords(prev => prev.filter(r => r.id !== id));
          Alert.alert('Success', 'Record deleted successfully');
        }
      }
    ]);
  };

  const calculateStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayRecords = records.filter(r => r.date === today || r.date === '2026-04-25'); // Support both real and mock today
    
    const foodCount = todayRecords.filter(r => r.type === 'food').length;
    const foodAmount = todayRecords
      .filter(r => r.type === 'food')
      .reduce((acc, r) => acc + parseInt(r.amount), 0);
    const waterAmount = todayRecords
      .filter(r => r.type === 'water')
      .reduce((acc, r) => acc + parseInt(r.amount), 0);

    return { foodCount, foodAmount, waterAmount };
  };

  const stats = calculateStats();

  const ViewWithKey = View as any;

  const RecordItem = ({ record }: any) => (
    <TouchableOpacity 
      style={styles.recordItem}
      onPress={() => Alert.alert('Feeding Details', 
        `Time: ${record.time}\n` +
        `Type: ${record.type === 'food' ? 'Cat Food' : 'Water'}\n` +
        `Amount: ${record.amount}\n` +
        `Remaining: ${record.level}\n` +
        `Status: Normal`
      )}
      onLongPress={() => handleDelete(record.id)}
      delayLongPress={500}
    >
      <View style={styles.recordLeft}>
        <View style={[styles.iconBg, { backgroundColor: record.type === 'food' ? `${COLORS.primary}15` : `${COLORS.warning}15` }]}>
          {record.type === 'food' ? <Utensils size={18} color={COLORS.primary} /> : <Droplet size={18} color={COLORS.warning} />}
        </View>
        <View style={styles.recordInfo}>
          <Text style={styles.recordTime}>{record.time}</Text>
          <Text style={styles.recordType}>{record.type === 'food' ? 'Food' : 'Water'}</Text>
        </View>
      </View>
      <View style={styles.recordRight}>
        <Text style={styles.recordAmount}>{record.amount}</Text>
        <Text style={styles.recordLevel}>Remaining {record.level}</Text>
      </View>
    </TouchableOpacity>
  );

  const groupedRecords = records.reduce((groups: any, record) => {
    const date = record.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(record);
    return groups;
  }, {});

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Feeding Records</Text>
        <TouchableOpacity style={styles.calendarBtn} onPress={() => setShowCalendar(true)}>
          <CalendarIcon size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[GLOBAL_STYLES.card, styles.statsCard]}>
          <Text style={styles.statsTitle}>Today's Stats</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.foodCount} Times</Text>
              <Text style={styles.statLabel}>Feed Count</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.foodAmount}g</Text>
              <Text style={styles.statLabel}>Total Food</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.waterAmount}ml</Text>
              <Text style={styles.statLabel}>Water Intake</Text>
            </View>
          </View>
        </View>

        {Object.keys(groupedRecords)
          .sort((a, b) => b.localeCompare(a))
          .map(date => (
            <ViewWithKey key={date} style={styles.dateSection}>
              <Text style={styles.dateTitle}>
                {date === '2026-04-25' ? 'Today' : date === '2026-04-24' ? 'Yesterday' : date}
              </Text>
              {groupedRecords[date].map((record: any) => (
                <RecordItem key={record.id} record={record} />
              ))}
            </ViewWithKey>
          ))}
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => Alert.alert('Add Record', 'Manual record addition coming soon')}
      >
        <Plus size={30} color="#fff" />
      </TouchableOpacity>

      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={onDayPress}
              markedDates={{
                [selectedDate]: { selected: true, selectedColor: COLORS.primary }
              }}
              theme={{
                todayTextColor: COLORS.primary,
                selectedDayBackgroundColor: COLORS.primary,
                arrowColor: COLORS.primary,
              }}
            />
            <TouchableOpacity 
              style={styles.closeBtn}
              onPress={() => setShowCalendar(false)}
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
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
  calendarBtn: {
    padding: 5,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  statsCard: {
    padding: 20,
    marginBottom: 25,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: '#eee',
  },
  dateSection: {
    marginBottom: 20,
  },
  dateTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#999',
    marginBottom: 10,
    marginLeft: 5,
  },
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  recordLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recordInfo: {
    justifyContent: 'center',
  },
  recordTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  recordType: {
    fontSize: 12,
    color: '#999',
  },
  recordRight: {
    alignItems: 'flex-end',
  },
  recordAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  recordLevel: {
    fontSize: 12,
    color: '#999',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    width: '100%',
    maxWidth: 400,
  },
  closeBtn: {
    marginTop: 10,
    padding: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  closeBtnText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default RecordsScreen;
