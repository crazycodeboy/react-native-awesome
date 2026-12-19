import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { BottomNavigation, Chip } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { useEvent } from 'expo';
import { VideoView, useVideoPlayer } from 'expo-video';
import Svg, { Path } from 'react-native-svg';
import { Action, Title, s, ink, violet, jade } from './Kit';

const photo = require('./media/route.png');

export function Chips() {
  const tags = ['Lake', 'Forest', 'Easy'];
  const [filters, setFilters] = useState([]);
  function toggle(tag) {
    setFilters(prev => prev.includes(tag) ? prev.filter(x => x !== tag) : [...prev, tag]);
  }
  return (
    <View style={s.card}>
      <Title icon="filter" tag="Paper">Pick your trail</Title>
      <View style={[s.row, { flexWrap: 'wrap', gap: 5 }]}>
        {tags.map(tag => (
          <Chip key={tag} selected={filters.includes(tag)} onPress={() => toggle(tag)}>{tag}</Chip>
        ))}
      </View>
      <View style={s.box}>
        <Text style={s.note}>SELECTED  ·  {filters.length} / 3</Text>
        <Text style={s.name}>{filters.join('  +  ') || 'Any trail'}</Text>
      </View>
      <Action label="Clear" onPress={() => setFilters([])} />
    </View>
  );
}

export function Theme() {
  const [dark, setDark] = useState(false);
  const color = dark ? '#7DE8CB' : violet;
  return (
    <View style={[s.card, { backgroundColor: dark ? '#213258' : 'white' }]}>
      <Text style={[s.name, { color }]}>Feather  /  {dark ? 'Night' : 'Day'}</Text>
      <View style={[s.row, { justifyContent: 'space-around' }]}>
        {[dark ? 'moon' : 'sun', 'compass', 'map', 'heart'].map(name => (
          <View key={name} style={[s.center, { width: 60, height: 70, borderRadius: 18,
            backgroundColor: dark ? '#314574' : '#F1EEFF' }]}>
            <Feather name={name} color={color} size={28} />
          </View>
        ))}
      </View>
      <Action label={dark ? 'Day theme' : 'Night theme'} icon={dark ? 'sun' : 'moon'}
        onPress={() => setDark(v => !v)} color={dark ? jade : violet} />
    </View>
  );
}

const routes = [
  { key: 'walk', title: 'Explore', icon: 'compass', name: 'Pine Lake' },
  { key: 'heart', title: 'Saved', icon: 'heart', name: 'Glacier Bay' },
  { key: 'log', title: 'Journal', icon: 'book-open', name: 'Day three' },
];

export function Navigation() {
  const [index, setIndex] = useState(0);
  const current = routes[index];
  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <View style={[s.center, { flex: 1, gap: 12 }]}>
        <Feather name={current.icon} size={53} color={violet} />
        <Text style={s.name}>{current.name}</Text>
        <Text style={s.tag}>{current.title}</Text>
      </View>
      <BottomNavigation.Bar navigationState={{ index, routes }}
        safeAreaInsets={{ bottom: 0 }} onTabPress={({ route }) => setIndex(routes.indexOf(route))}
        renderIcon={({ route, color }) => <Feather name={route.icon} size={22} color={color} />} />
    </View>
  );
}

export function Article() {
  const [expanded, setExpanded] = useState(false);
  return (
    <View style={s.card}>
      <Title icon="book-open" tag="Text">Field notes</Title>
      <View style={s.box}>
        <Text numberOfLines={expanded ? undefined : 2} style={[s.note, { fontSize: 16, lineHeight: 23 }]}>
          <Text style={{ fontWeight: '800', color: violet }}>Pine Lake. </Text>
          Take the north trail from the bridge. At the fork, turn left and follow the creek.
          <Text style={{ color: jade, fontWeight: '700' }}> The lookout </Text>
          is a short walk past the old oak.
        </Text>
      </View>
      <Action label={expanded ? 'Show less' : 'Read more'} onPress={() => setExpanded(x => !x)} />
    </View>
  );
}

export function Photo() {
  const [crop, setCrop] = useState(false);
  return (
    <View style={s.card}>
      <Title icon="image" tag={crop ? 'cover' : 'contain'}>Image</Title>
      <Image source={photo} accessibilityLabel="Pine Lake trail card" resizeMode={crop ? 'cover' : 'contain'}
        style={{ backgroundColor: '#DFE7FF', width: '100%', height: 146, borderRadius: 14 }} />
      <Action label={crop ? 'Show full image' : 'Fill frame'} onPress={() => setCrop(v => !v)} />
    </View>
  );
}

export function Video() {
  const player = useVideoPlayer(require('./media/race.mp4'), p => {
    p.muted = true;
    p.loop = true;
  });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  return (
    <View style={s.card}>
      <Title icon="film" tag="Expo Video">Replay</Title>
      <VideoView player={player} nativeControls={false} contentFit="contain"
        style={{ width: '100%', height: 155, backgroundColor: '#111B36', borderRadius: 12 }} />
      <Action label={isPlaying ? 'Pause' : 'Play'} icon={isPlaying ? 'pause' : 'play'}
        onPress={() => isPlaying ? player.pause() : player.play()} />
    </View>
  );
}

const stops = [
  { x: 15, y: 70, name: 'Bridge', km: 0 },
  { x: 52, y: 38, name: 'Lookout', km: 2 },
  { x: 85, y: 56, name: 'Pine Lake', km: 4 },
];

export function TrailMap() {
  const [index, setIndex] = useState(0);
  const stop = stops[index];
  return (
    <View style={s.card}>
      <Title icon="map" tag="SVG">Tap a stop</Title>
      <View style={{ height: 160, backgroundColor: '#DAF3DF', borderRadius: 16, overflow: 'hidden' }}>
        <Svg width="100%" height="100%" viewBox="0 0 300 160" preserveAspectRatio="none">
          <Path fill="#B6E9D2" d="M0 0H135Q80 64 0 108Z M0 160H172L139 100Z" />
          <Path fill="#87D6F6" d="M240 0H300V160H185Q165 120 246 80T240 0Z" />
          <Path d="M0 5L127 160M20 0L270 160M0 130L232 0" stroke="white" strokeWidth={5} />
          <Path d="M45 112L85 82L120 95L156 61L199 40L255 90" stroke={violet}
            strokeWidth={5} strokeLinejoin="round" fill="none" />
        </Svg>
        {stops.map(({ x, y, name }, i) => (
          <Pressable key={name} accessibilityRole="button" accessibilityLabel={name}
            accessibilityState={{ selected: i === index }} onPress={() => setIndex(i)}
            style={[s.center, { position: 'absolute', left: x + '%', top: y + '%',
              width: 44, height: 44, marginLeft: -22, marginTop: -22 }]}>
            <View style={[s.center, { width: 33, height: 33, borderRadius: 17, borderWidth: 3,
              borderColor: 'white', backgroundColor: i === index ? violet : ink }]}>
              <Text style={s.actionText}>{i + 1}</Text>
            </View>
          </Pressable>
        ))}
      </View>
      <View style={s.row}>
        <Text style={s.title}>{stop.name}</Text>
        <Text style={s.tag}>{stop.km} km</Text>
      </View>
    </View>
  );
}
