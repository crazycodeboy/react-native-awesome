import { useMemo, useRef, useState } from 'react';
import { Animated, Easing, PanResponder, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Action, Title, s, jade, violet } from './Kit';

export function Race() {
  const [distance, setDistance] = useState(0);
  const timed = useRef(new Animated.Value(0)).current;
  const spring = useRef(new Animated.Value(0)).current;
  function play() {
    timed.setValue(0);
    spring.setValue(0);
    const config = { toValue: distance, useNativeDriver: true };
    Animated.parallel([
      Animated.timing(timed, { ...config, duration: 1200, easing: Easing.linear }),
      Animated.spring(spring, { ...config, stiffness: 80, damping: 9, mass: 1 }),
    ]).start();
  }
  return (
    <View style={s.card}>
      <Title icon="activity" tag="Animated">Same finish</Title>
      {[[timed, 'timing', violet], [spring, 'spring', jade]].map(([x, name, color]) => (
        <View key={name}>
          <Text style={[s.name, { color }]}>{name}</Text>
          <View style={styles.track} onLayout={e => setDistance((e.nativeEvent.layout.width - 30) * 0.74)}>
            <View style={[styles.goal, { left: distance + 15 }]} />
            <Animated.View style={[styles.runner, s.center, { backgroundColor: color, transform: [{ translateX: x }] }]}>
              <Feather name="chevrons-right" color="white" size={21} />
            </Animated.View>
          </View>
        </View>
      ))}
      <Action label="Run both" icon="play" onPress={play} />
    </View>
  );
}

export function Drag() {
  const xy = useRef(new Animated.ValueXY()).current;
  const [dragging, setDragging] = useState(false);
  const pan = useMemo(() => {
    const reset = () => {
      setDragging(false);
      Animated.spring(xy, { toValue: { x: 0, y: 0 }, useNativeDriver: false, bounciness: 12 }).start();
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => { xy.stopAnimation(); setDragging(true); },
      onPanResponderMove: (_, g) => xy.setValue({ x: g.dx, y: g.dy }),
      onPanResponderRelease: reset,
      onPanResponderTerminate: reset,
    });
  }, [xy]);
  return (
    <View style={s.card}>
      <Title icon="move" tag="PanResponder">Drag the pin</Title>
      <View style={[styles.pad, s.center]}>
        {Array.from({ length: 9 }, (_, i) => <View key={i} style={[styles.grid, { left: (i + 1) * 10 + '%' }]} />)}
        <View style={styles.origin} />
        <Animated.View {...pan.panHandlers} style={[styles.pin, s.center, {
          backgroundColor: dragging ? jade : violet, transform: xy.getTranslateTransform(),
        }]}>
          <Feather name="map-pin" size={27} color="white" />
        </Animated.View>
      </View>
      <Text style={s.note}>{dragging ? 'Release to spring back' : 'Move in any direction'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 30, marginVertical: 6, backgroundColor: '#EEF1FC', borderRadius: 15 },
  goal: { position: 'absolute', width: 3, height: 42, top: -6, backgroundColor: '#7D88A6' },
  runner: { width: 30, height: 30, borderRadius: 15 },
  pad: { height: 182, borderRadius: 18, overflow: 'hidden', backgroundColor: '#EEF2FE' },
  grid: { position: 'absolute', width: 1, height: '100%', backgroundColor: '#DEE4F6' },
  origin: { position: 'absolute', width: 68, height: 68, borderRadius: 34, borderWidth: 2,
    borderStyle: 'dashed', borderColor: '#9185E9' },
  pin: { width: 54, height: 54, borderRadius: 27 },
});
