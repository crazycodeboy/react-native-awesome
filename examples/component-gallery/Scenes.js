import { useState } from 'react';
import { FlatList, Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import PagerView from 'react-native-pager-view';
import Svg, { Circle, Line, Polyline, Rect } from 'react-native-svg';
import Landscape from './Landscape';

const trails = [
  { id: 'pine', name: 'Pine Lake', km: 4, index: 0 },
  { id: 'bay', name: 'Glacier Bay', km: 8, index: 1 },
  { id: 'rock', name: 'Red Rock', km: 12, index: 2 },
];

export function Tabs({ labels, active, onSelect, compact = false }) {
  return (
    <View style={styles.tabs}>
      {labels.map((label, i) => (
        <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: active === i }}
          onPress={() => onSelect(i)} style={[styles.tab, !compact && styles.fill, active === i && styles.current]}>
          <Text style={[styles.label, active === i && styles.light]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Pager() {
  const [page, setPage] = useState(0);
  return (
    <View>
      <PagerView style={{ height: 152 }} initialPage={0}
        onPageSelected={e => setPage(e.nativeEvent.position)}>
        {trails.map(trail => (
          <View key={trail.id} collapsable={false}>
            <Landscape index={trail.index} />
          </View>
        ))}
      </PagerView>
      <View style={[styles.row, { padding: 16 }]}>
        <View accessibilityLiveRegion="polite">
          <Text style={styles.title}>{trails[page].name}</Text>
          <Text style={styles.note}>{trails[page].km} km   /   {page + 1} of {trails.length}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 5 }}>
          {trails.map((item, i) => <View key={item.id} style={[styles.dot, page === i && styles.activeDot]} />)}
        </View>
      </View>
    </View>
  );
}

function TrailRow({ item }) {
  return (
    <View style={styles.item}>
      <View style={styles.thumbnail}><Landscape index={item.index} width={54} height={38} /></View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.distance}>{item.km} km</Text>
    </View>
  );
}

const groups = [
  { title: 'SHORT', data: trails.filter(t => t.km <= 5) },
  { title: 'LONG', data: trails.filter(t => t.km > 5) },
];

export function Lists() {
  const [grouped, setGrouped] = useState(0);
  const common = { renderItem: TrailRow, keyExtractor: item => item.id };
  return (
    <View style={[styles.card, { minHeight: 278 }]}>
      <Tabs labels={['FlatList', 'SectionList']} active={grouped} onSelect={setGrouped} />
      {grouped === 0
        ? <FlatList {...common} data={trails} />
        : <SectionList {...common} sections={groups}
            renderSectionHeader={({ section }) => <Text style={styles.kicker}>{section.title}</Text>} />}
    </View>
  );
}

export function Filter() {
  const [limit, setLimit] = useState(12);
  const visible = trails.filter(item => item.km <= limit);
  return (
    <View style={[styles.card, { minHeight: 319 }]}>
      <View style={styles.row}>
        <Text style={styles.title}>Max distance</Text>
        <Text style={styles.badge}>{limit} km</Text>
      </View>
      <Slider accessibilityLabel="Maximum distance in kilometres"
        minimumValue={4} maximumValue={12} step={4} value={limit}
        minimumTrackTintColor="#6352DF" maximumTrackTintColor="#D5D9EE" thumbTintColor="#6352DF"
        onValueChange={setLimit} style={{ height: 44 }} />
      <Text accessibilityLiveRegion="polite" style={styles.kicker}>{visible.length} OF {trails.length} TRAILS</Text>
      {visible.map(item => <TrailRow key={item.id} item={item} />)}
    </View>
  );
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const distances = [4, 7, 3, 9, 6, 12, 8];
const peak = Math.max(...distances);
const points = distances.map((km, i) => ({ x: 20 + i * 40, y: 100 - 90 * km / peak, km }));

export function Chart() {
  const [line, setLine] = useState(0);
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View>
          <Text style={styles.kicker}>THIS WEEK</Text>
          <Text style={styles.title}>{distances.reduce((a, b) => a + b, 0)} km</Text>
        </View>
        <Tabs compact labels={['Bars', 'Line']} active={line} onSelect={setLine} />
      </View>
      <View accessible accessibilityLabel={distances.map((d,i) => days[i] + ' ' + d + ' km').join(', ')}>
        <Svg width="100%" height={120} viewBox="0 0 280 110">
          {[10, 40, 70, 100].map(y => <Line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#E2E4F4" />)}
          {line === 1 && <Polyline points={points.map(p => p.x + ',' + p.y).join(' ')}
            fill="none" stroke="#6352DF" strokeWidth={4} strokeLinejoin="round" />}
          {points.map(({x,y,km}) => {
            const color = km === peak ? '#049783' : '#6352DF';
            return line === 1
              ? <Circle key={x} cx={x} cy={y} r="5" fill={color} stroke="white" strokeWidth="2" />
              : <Rect key={x} x={x - 11} y={y} width="22" height={100 - y} rx={5} fill={color} />;
          })}
        </Svg>
        <View style={styles.row}>
          {days.map((day,i) => (
            <View key={day} style={{flex: 1, alignItems: 'center'}}>
              <Text style={styles.note}>{day}</Text>
              <Text style={styles.label}>{distances[i]}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 7 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#F1F1FB', padding: 4, borderRadius: 14 },
  fill: { flexGrow: 1 },
  tab: { alignItems: 'center', paddingHorizontal: 10, paddingVertical: 11, borderRadius: 11 },
  current: { backgroundColor: '#5845CC' },
  label: { fontSize: 14, fontWeight: '700', color: '#353659' },
  light: { color: 'white' },
  title: { fontSize: 22, fontWeight: '800', color: '#192044' },
  note: { fontSize: 13, fontWeight: '500', color: '#595E7B' },
  kicker: { color: '#6256BC', fontSize: 12, letterSpacing: 1.3, fontWeight: '800' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7 },
  thumbnail: { borderRadius: 9, overflow: 'hidden' },
  name: { fontSize: 16, fontWeight: '700', color: '#192044', flex: 1 },
  distance: { fontSize: 14, fontWeight: '700', color: '#007769' },
  badge: { backgroundColor: '#E3F9F3', color: '#007769', paddingVertical: 6, paddingHorizontal: 12,
    borderRadius: 12, fontWeight: '700', fontSize: 17 },
  dot: { width: 7, height: 7, backgroundColor: '#D5D9EE', borderRadius: 4 },
  activeDot: { backgroundColor: '#6352DF', width: 22 },
});
