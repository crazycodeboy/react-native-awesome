import { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { Action, s } from './Kit';
import { Race, Drag } from './Motion';
import { Swipe, Confirm, Sort } from './Actions';
import { Chips, Theme, Navigation, Article, Photo, Video, TrailMap } from './Explore';

const scenes = [Race, Drag, Swipe, Confirm, Sort, Chips, Theme, Navigation, Article, Photo, Video, TrailMap];

export default function App() {
  const [index, setIndex] = useState(0);
  const Scene = scenes[index];
  const move = by => setIndex(i => (i + by + scenes.length) % scenes.length);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider>
          <StatusBar barStyle="light-content" />
          <View style={s.cover}>
            <Text style={styles.heading}>Trail lab   /   {index + 1} of {scenes.length}</Text>
            <View style={styles.frame}><Scene /></View>
            <View style={styles.nav}>
              <Action label="Back" onPress={() => move(-1)} color="#344364" />
              <Action label="Next" onPress={() => move(1)} />
            </View>
          </View>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
const styles = StyleSheet.create({
  heading: { position: 'absolute', top: '12%', alignSelf: 'center', color: 'white',
    fontWeight: '700', fontSize: 18, letterSpacing: 1 },
  frame: { width: '100%', maxWidth: 420, height: 304, alignSelf: 'center',
    borderRadius: 22, overflow: 'hidden', backgroundColor: 'white' },
  nav: { position: 'absolute', bottom: '12%', alignSelf: 'center', flexDirection: 'row', gap: 30 },
});
