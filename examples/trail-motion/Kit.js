import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

export const ink = '#182644', violet = '#5D47D9', jade = '#087B71', coral = '#DB573E';

export function Title({ icon, children, tag }) {
  return (
    <View style={s.row}>
      <Feather name={icon} size={21} color={violet} />
      <Text accessibilityRole="header" style={s.title}>{children}</Text>
      {tag && <Text style={s.tag}>{tag}</Text>}
    </View>
  );
}

export function Action({ label, onPress, color = violet, icon }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({pressed}) => [s.action, {backgroundColor: color, opacity: pressed ? 0.76 : 1}]}>
      {icon && <Feather name={icon} size={18} color="white" />}
      <Text style={s.actionText}>{label}</Text>
    </Pressable>
  );
}

export const s = StyleSheet.create({
  card: { flex: 1, backgroundColor: 'white', justifyContent: 'space-between', padding: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  title: { flex: 1, fontSize: 20, fontWeight: '800', color: ink },
  name: { fontSize: 17, fontWeight: '700', color: ink },
  note: { fontSize: 14, color: '#485975', lineHeight: 21 },
  tag: { fontSize: 12, fontWeight: '800', color: jade, backgroundColor: '#DDF8EE',
    borderRadius: 10, paddingHorizontal: 9, paddingVertical: 5 },
  action: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
    borderRadius: 14, minHeight: 44, paddingHorizontal: 14 },
  actionText: { color: 'white', fontWeight: '700', fontSize: 15 },
  box: { borderRadius: 15, backgroundColor: '#F1F3FC', padding: 15, gap: 6 },
  center: { justifyContent: 'center', alignItems: 'center' },
  cover: { backgroundColor: '#111B36', flex: 1, justifyContent: 'center', padding: 8 },
});
