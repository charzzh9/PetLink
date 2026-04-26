import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Dimensions,
  Alert
} from 'react-native';
import { COLORS, GLOBAL_STYLES } from '../theme';
import { ChevronLeft, AlertCircle, RefreshCw } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';
import { useTemperature } from '../context/TemperatureContext';

const HealthScreen = ({ navigation }: any) => {
  const { temperature, getHealthStatus } = useTemperature();
  const [refreshing, setRefreshing] = React.useState(false);

  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        data: [38.5, 38.7, 39.2, 38.8, 38.6, 38.9, temperature],
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        strokeWidth: 2
      }
    ]
  };

  const status = getHealthStatus(temperature);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Health Monitoring</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Current Temp Card */}
        <View style={[GLOBAL_STYLES.card, styles.tempCard]}>
          <Text style={styles.cardTitle}>Current Body Temp</Text>
          <View style={styles.tempRow}>
            <Text style={[styles.tempValue, { color: status.color }]}>{temperature}</Text>
            <Text style={[styles.tempUnit, { color: status.color }]}>℃</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
          </View>
          <Text style={styles.updateTime}>Last updated: {new Date().getHours()}:{new Date().getMinutes().toString().padStart(2, '0')}</Text>
        </View>

        {/* Temperature Standards Card */}
        <View style={[GLOBAL_STYLES.card, styles.standardsCard]}>
          <Text style={styles.cardTitle}>Temperature Reference Standards</Text>
          <View style={styles.standardsList}>
            <View style={styles.standardItem}>
              <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.standardLabel}>Healthy: </Text>
              <Text style={styles.standardValue}>38.0℃ - 39.5℃</Text>
            </View>
            <View style={styles.standardItem}>
              <View style={[styles.dot, { backgroundColor: '#FFC107' }]} />
              <Text style={styles.standardLabel}>Caution: </Text>
              <Text style={styles.standardValue}>39.6℃ - 39.9℃</Text>
            </View>
            <View style={styles.standardItem}>
              <View style={[styles.dot, { backgroundColor: '#ff5252' }]} />
              <Text style={styles.standardLabel}>Abnormal: </Text>
              <Text style={styles.standardValue}>{'<38.0℃ or ≥40.0℃'}</Text>
            </View>
          </View>
        </View>

        {/* Chart Section */}
        <View style={[GLOBAL_STYLES.card, styles.chartCard]}>
          <Text style={styles.cardTitle}>7-Day Temp Variation</Text>
          <LineChart
            data={chartData}
            width={Dimensions.get('window').width - 80}
            height={220}
            chartConfig={{
              backgroundColor: '#fff',
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: "4",
                strokeWidth: "2",
                stroke: COLORS.primary
              }
            }}
            bezier
            style={styles.chart}
          />
        </View>

        {/* Health Advice */}
        <View style={[GLOBAL_STYLES.card, styles.adviceCard]}>
          <Text style={styles.cardTitle}>Health Advice</Text>
          <View style={styles.adviceItem}>
            <AlertCircle size={18} color={COLORS.primary} />
            <Text style={styles.adviceText}>Normal temp range for cats is 38.0-39.5℃.</Text>
          </View>
          <View style={styles.adviceItem}>
            <AlertCircle size={18} color={COLORS.primary} />
            <Text style={styles.adviceText}>Temp above 39.5℃ may indicate a fever.</Text>
          </View>
          <View style={styles.adviceItem}>
            <AlertCircle size={18} color={COLORS.primary} />
            <Text style={styles.adviceText}>Seek vet help if high temp persists.</Text>
          </View>
        </View>
      </ScrollView>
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
  tempCard: {
    alignItems: 'center',
    padding: 30,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 15,
  },
  tempValue: {
    fontSize: 64,
    fontWeight: 'bold',
  },
  tempUnit: {
    fontSize: 24,
    marginBottom: 12,
    marginLeft: 5,
  },
  statusBadge: {
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 15,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  updateTime: {
    fontSize: 12,
    color: '#999',
  },
  chartCard: {
    padding: 20,
    marginBottom: 20,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  adviceCard: {
    padding: 20,
    marginBottom: 30,
  },
  adviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  adviceText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
  standardsCard: {
    marginBottom: 15,
  },
  standardsList: {
    marginTop: 10,
  },
  standardItem: {
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  standardLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    width: 80,
  },
  standardValue: {
    fontSize: 14,
    color: '#666',
  },
});

export default HealthScreen;
