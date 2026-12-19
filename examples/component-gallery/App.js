import { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { Tabs, Pager, Lists, Filter, Chart } from './Scenes';

const scenes = [Pager, Lists, Filter, Chart];

export default function App() {
  const [active, setActive] = useState(0);
  const Scene = scenes[active];
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.heading}>Trail guide</Text>
      <Tabs labels={['Pager', 'Lists', 'Filter', 'Chart']} active={active} onSelect={setActive} />
      <View style={styles.frame}>
        <Scene />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#111A38', paddingTop: 72, paddingHorizontal: 14, gap: 20 },
  heading: { color: 'white', fontSize: 28, fontWeight: '800' },
  frame: { backgroundColor: 'white', borderRadius: 18, overflow: 'hidden', flexShrink: 1 },
});
