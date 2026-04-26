import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList, SafeAreaView, Modal, Animated, Platform } from 'react-native';
import { ChevronLeft, Clock, Trash2 } from 'lucide-react-native';
import { COLORS, SIZES, GLOBAL_STYLES } from '../theme';

const HistoryScreen = ({ navigation }: any) => {
  const [records, setRecords] = useState([
    { id: '1', time: '14:35' },
    { id: '2', time: '12:20' },
    { id: '3', time: '08:15' },
    { id: '4', time: '19:45' },
    { id: '5', time: '07:00' },
  ]);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  const handleDelete = (id: string) => {
    setSelectedId(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = () => {
    if (selectedId) {
      setRecords(records.filter(r => r.id !== selectedId));
      setDeleteModalVisible(false);
      setSelectedId(null);
    }
  };

  const renderItem = ({ item }: any) => (
    <View style={GLOBAL_STYLES.card}>
      <View style={styles.recordItemInner}>
        <View style={styles.recordLeft}>
          <Clock size={24} color={COLORS.primary} />
          <Text style={[GLOBAL_STYLES.body, { marginLeft: 15, fontSize: 16 }]}>{item.time}</Text>
        </View>
        <TouchableOpacity 
          onPress={() => handleDelete(item.id)} 
          activeOpacity={0.7}
          style={styles.deleteBtn}
        >
          <Trash2 size={20} color={COLORS.error} />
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
        <Text style={GLOBAL_STYLES.title}>Feeding Records</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={records}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: SIZES.padding }}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.statsFooter}>
        <Text style={[GLOBAL_STYLES.body, { fontWeight: '600', color: COLORS.textTitle }]}>
          Total Today: {records.length} times
        </Text>
        {records.length > 0 && (
          <Text style={[GLOBAL_STYLES.hint, { marginTop: 4 }]}>
            Earliest: {records[records.length - 1].time}  |  Latest: {records[0].time}
          </Text>
        )}
      </View>

      {/* Delete Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[GLOBAL_STYLES.card, { width: '80%', padding: 24, alignItems: 'center' }]}>
            <Text style={[GLOBAL_STYLES.title, { marginBottom: 20 }]}>Delete this record?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalBtn, styles.cancelBtn]} 
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={GLOBAL_STYLES.body}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalBtn, styles.confirmBtn]} 
                onPress={confirmDelete}
              >
                <Text style={[GLOBAL_STYLES.body, { color: COLORS.white, fontWeight: '600' }]}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  recordItemInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recordLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteBtn: {
    padding: 8,
    backgroundColor: '#FFF5F5',
    borderRadius: 8,
  },
  statsFooter: {
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    height: 44,
    borderRadius: SIZES.btnRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#F5F5F5',
  },
  confirmBtn: {
    backgroundColor: COLORS.error,
  },
});

export default HistoryScreen;
