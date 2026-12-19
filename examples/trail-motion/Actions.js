import { useRef, useState } from 'react';
import { Alert, Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Action, Title, s, coral, jade, violet } from './Kit';

function Route({ starred = false }) {
  return (
    <View style={[s.row, styles.item]}>
      <Image source={require('./media/route.png')} style={styles.photo} />
      <View style={{ flex: 1 }}>
        <Text style={s.name}>Pine Lake</Text>
        <Text style={s.note}>4 km  ·  Easy</Text>
      </View>
      <Feather color={starred ? jade : '#677393'} name={starred ? 'check-circle' : 'more-horizontal'} size={21} />
    </View>
  );
}

export function Swipe() {
  const row = useRef(null);
  const [saved, setSaved] = useState(false);
  const [hidden, setHidden] = useState(false);
  function save() { row.current?.close(); setSaved(!saved); }
  function hide() { row.current?.close(); setHidden(true); }
  const action = (name, color, handler) => (
    <Pressable accessibilityRole="button" onPress={handler} style={[s.center, { width: 90, backgroundColor: color }]}>
      <Text style={s.actionText}>{name}</Text>
    </Pressable>
  );
  return (
    <View style={s.card}>
      <Title icon="inbox" tag={saved ? 'Saved' : 'Inbox'}>Trail inbox</Title>
      <Text style={s.note}>Swipe right to save, left to hide.</Text>
      {hidden ? <View style={s.box}><Text style={s.name}>Route hidden</Text></View> :
        <View style={styles.clip}>
          <Swipeable ref={row} overshootLeft={false} overshootRight={false}
            renderLeftActions={() => action(saved ? 'Unsave' : 'Save', jade, save)}
            renderRightActions={() => action('Hide', coral, hide)}>
            <Route starred={saved} />
          </Swipeable>
        </View>}
      {hidden ? <Action label="Undo" onPress={() => setHidden(false)} /> :
        <View style={s.row}>
          <Action label={saved ? 'Unsave' : 'Save'} color={jade} onPress={save} />
          <Action label="Hide" color={coral} onPress={hide} />
        </View>}
    </View>
  );
}

export function Confirm() {
  const [saved, setSaved] = useState(true);
  function remove() {
    Alert.alert('Remove Pine Lake?', 'This only changes your saved trails.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setSaved(false) },
    ]);
  }
  return (
    <View style={s.card}>
      <Title icon="alert-circle" tag="Alert">Saved trails</Title>
      {saved ? <Route starred /> : <Text style={s.name}>No saved trails</Text>}
      <Action label={saved ? 'Remove trail' : 'Undo'} color={saved ? coral : jade}
        onPress={saved ? remove : () => setSaved(true)} />
    </View>
  );
}

const orders = ['Distance', 'Name', 'Elevation'];
export function Sort() {
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState(orders[0]);
  const dismiss = () => setOpen(false);
  return (
    <View style={s.card}>
      <Title icon="sliders" tag="Modal">Trail order</Title>
      <View style={s.box}>
        <Text style={s.note}>SORT BY</Text>
        <Text style={s.name}>{order}</Text>
      </View>
      <Action label="Change order" onPress={() => setOpen(true)} />
      <Modal transparent visible={open} animationType="fade" onRequestClose={dismiss}
        statusBarTranslucent navigationBarTranslucent>
        <View style={styles.scrim}>
          <Pressable style={StyleSheet.absoluteFill} onPress={dismiss} accessibilityLabel="Dismiss" />
          <View style={styles.modal}>
            <Title icon="list">Sort by</Title>
            {orders.map(item => (
              <Pressable key={item} accessibilityRole="radio" accessibilityState={{ checked: item === order }}
                onPress={() => { setOrder(item); dismiss(); }} style={[s.row, { minHeight: 46 }]}>
                <Feather name={item === order ? 'check-circle' : 'circle'} size={20} color={violet} />
                <Text style={s.name}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  item: { backgroundColor: '#F1F3FC', padding: 13, borderRadius: 14 },
  clip: { borderRadius: 14, overflow: 'hidden' },
  photo: { width: 66, height: 54, resizeMode: 'cover', borderRadius: 10 },
  scrim: { flex: 1, backgroundColor: '#0A123785', alignItems: 'center', justifyContent: 'center' },
  modal: { width: '78%', maxWidth: 340, borderRadius: 23, backgroundColor: 'white', padding: 22, gap: 5 },
});
