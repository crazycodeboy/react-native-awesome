import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const places = [
  { id: 'pier', title: '落日码头', note: '吹海风，看晚霞', color: '#ffcf99' },
  { id: 'books', title: '转角书店', note: '翻一本旧书', color: '#cbd3ff' },
  { id: 'park', title: '湖畔公园', note: '沿湖骑行', color: '#afebcb' },
  { id: 'market', title: '老街夜市', note: '尝一份小吃', color: '#ffcccd' },
];

export default function App() {
  const [selectedId, setSelectedId] = useState(places[0].id);
  const [reversed, setReversed] = useState(false);
  const rows = reversed ? [...places].reverse() : places;
  const index = rows.findIndex(place => place.id === selectedId);

  return (
    <View style={s.page}>
      <StatusBar style="dark" />
      <FlatList
        contentContainerStyle={s.list}
        data={rows}
        keyExtractor={item => item.id}
        extraData={selectedId}
        ListHeaderComponent={
          <View>
            <Text style={s.kicker}>CITY WALK    /    周末计划</Text>
            <Text accessibilityRole="header" style={s.title}>周末去哪儿？</Text>
            <Text style={s.hint}>选一站，再把列表倒过来。</Text>
          </View>
        }
        renderItem={({ item }) => {
          const picked = item.id === selectedId;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: picked }}
              accessibilityLabel={item.title + '，' + item.note}
              onPress={() => setSelectedId(item.id)}
              style={[s.row, picked && s.picked]}
            >
              <View style={[s.tile, { backgroundColor: item.color }]}>
                <Text style={s.symbol}>{item.title[0]}</Text>
              </View>
              <View style={s.copy}>
                <Text style={[s.name, picked && s.bright]}>{item.title}</Text>
                <Text style={[s.note, picked && s.soft]}>{item.note}</Text>
              </View>
              <Text style={[s.action, picked && s.active]}>{picked ? '已选' : '选择'}</Text>
            </Pressable>
          );
        }}
        ListFooterComponent={
          <View>
            <Text accessibilityLiveRegion="polite" style={s.result}>
              {rows[index].title} · 第 {index + 1} 站
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setReversed(value => !value)}
              style={s.button}
            >
              <Text style={s.label}>{reversed ? '恢复顺序' : '倒序排列'}</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f6f6ef' },
  list: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 68 },
  kicker: { fontSize: 12, fontWeight: '700', letterSpacing: 1.6, color: '#006556' },
  title: { marginTop: 9, fontSize: 32, fontWeight: '800', color: '#142f32' },
  hint: { marginTop: 4, marginBottom: 23, fontSize: 15, color: '#425d60' },
  row: {
    backgroundColor: 'white', borderRadius: 18, marginBottom: 10,
    padding: 15, flexDirection: 'row', alignItems: 'center', gap: 13,
  },
  picked: { backgroundColor: '#133c3b' },
  tile: { minWidth: 46, minHeight: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  symbol: { color: '#21383e', fontWeight: '700', fontSize: 21 },
  copy: { flex: 1 },
  name: { fontSize: 17, color: '#142f32', fontWeight: '700' },
  note: { fontSize: 13, marginTop: 3, color: '#526466' },
  bright: { color: '#fff' },
  soft: { color: '#d3eeea' },
  action: { color: '#426462', fontSize: 13, padding: 7 },
  active: { color: '#103830', backgroundColor: '#8defc3', borderRadius: 10, fontWeight: '700' },
  result: { marginVertical: 14, textAlign: 'center', color: '#285450', fontWeight: '600', fontSize: 15 },
  button: { alignItems: 'center', backgroundColor: '#007061', padding: 16, borderRadius: 16 },
  label: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
