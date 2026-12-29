import { useState, useRef } from 'react';
import { View, Text, Image, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { scenes } from './scenes';
import { MAX_TRIES, judgeTap, targetFor } from './logic';

export default function App() {
  const { width, height } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [tries, setTries] = useState(MAX_TRIES);
  const [result, setResult] = useState(null); // null | 'won' | 'lost'
  const [score, setScore] = useState(0);
  const done = useRef(false); // blocks extra taps after a round ends

  const scene = scenes[index % scenes.length];
  const target = targetFor(index, scenes);
  const w = Math.min(width - 24, (height - 220) * scene.aspect);
  const h = w / scene.aspect;

  function finish(outcome) {
    done.current = true;
    setResult(outcome);
    if (outcome === 'won') setScore((s) => s + 1);
    setTimeout(() => {
      setIndex((i) => i + 1);
      setTries(MAX_TRIES);
      setResult(null);
      done.current = false;
    }, outcome === 'won' ? 1200 : 2500);
  }

  function onTap(e) {
    if (done.current) return;
    const x = (e.nativeEvent.locationX ?? e.nativeEvent.offsetX) / w;
    const y = (e.nativeEvent.locationY ?? e.nativeEvent.offsetY) / h;
    const next = judgeTap(tries, x, y, target.box);
    setTries(next.tries);
    if (next.result) finish(next.result);
  }

  const place = ([x, y, bwidth, bheight]) => ({
    position: 'absolute', left: x * w, top: y * h, width: bwidth * w, height: bheight * h,
  });

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Find the {target.name}!</Text>
      <Text style={styles.info}>{'⭐'.repeat(tries)}   Score: {score}</Text>
      <Pressable onPress={onTap} style={[styles.picture, { width: w, height: h, backgroundColor: scene.color ?? '#c8955c' }]}>
        <View pointerEvents="none" style={{ width: w, height: h }}>
          {scene.image && <Image source={scene.image} style={{ width: w, height: h }} />}
          {scene.items?.map((item) => (
            <View key={item.name} style={[place(item.box), styles.center]}>
              <Text style={{ fontSize: item.box[2] * w * 0.7 }}>{item.emoji}</Text>
            </View>
          ))}
          {result && <View style={[place(target.box), styles.outline, result === 'won' && { borderColor: '#1a9e4b' }]} />}
        </View>
      </Pressable>
      <Text style={styles.info}>
        {result === 'won' ? 'Well done! 🎉' : result === 'lost' ? 'Here it is!' : 'Tap the picture'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff8e7', gap: 14 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#333' },
  info: { fontSize: 20, color: '#333' },
  picture: { backgroundColor: '#c8955c', borderRadius: 16, overflow: 'hidden' },
  center: { alignItems: 'center', justifyContent: 'center' },
  outline: { borderWidth: 5, borderColor: '#e5322d', borderRadius: 12 },
});
