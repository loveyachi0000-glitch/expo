import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const GAME_TIME = 30;

function getRandomTarget() {
  return {
    left: `${10 + Math.random() * 70}%`,
    top: `${15 + Math.random() * 65}%`,
  };
}

export default function App() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [target, setTarget] = useState(getRandomTarget());
  const [started, setStarted] = useState(false);

  const isGameOver = started && timeLeft <= 0;

  useEffect(() => {
    if (!started || isGameOver) {
      return undefined;
    }

    const timer = setInterval(() => {
      setTimeLeft((current) => (current > 0 ? current - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [started, isGameOver]);

  const startGame = () => {
    setStarted(true);
    setScore(0);
    setTimeLeft(GAME_TIME);
    setTarget(getRandomTarget());
  };

  const hitTarget = () => {
    if (isGameOver || !started) {
      return;
    }

    setScore((current) => current + 1);
    setTarget(getRandomTarget());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Shooting Game</Text>
      <Text style={styles.subtitle}>Tap the moving target as fast as you can.</Text>

      <View style={styles.scoreRow}>
        <Text style={styles.badge}>Score: {score}</Text>
        <Text style={styles.badge}>Time: {timeLeft}s</Text>
      </View>

      <View style={styles.arena}>
        {!started ? (
          <Pressable style={styles.centerButton} onPress={startGame}>
            <Text style={styles.centerButtonText}>Start</Text>
          </Pressable>
        ) : isGameOver ? (
          <View style={styles.centerResult}>
            <Text style={styles.gameOver}>Game Over</Text>
            <Text style={styles.finalScore}>Final score: {score}</Text>
            <Pressable style={styles.centerButton} onPress={startGame}>
              <Text style={styles.centerButtonText}>Play Again</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable style={[styles.target, target]} onPress={hitTarget}>
            <Text style={styles.targetText}>💥</Text>
          </Pressable>
        )}
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 8,
  },
  subtitle: {
    color: '#cbd5e1',
    marginBottom: 20,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  badge: {
    color: '#f8fafc',
    backgroundColor: '#1e293b',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    overflow: 'hidden',
    fontWeight: '600',
  },
  arena: {
    width: '100%',
    maxWidth: 360,
    aspectRatio: 1,
    backgroundColor: '#111827',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#334155',
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  target: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#f43f5e',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#f43f5e',
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  targetText: {
    fontSize: 28,
  },
  centerButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
  },
  centerButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  centerResult: {
    alignItems: 'center',
    gap: 10,
  },
  gameOver: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '700',
  },
  finalScore: {
    color: '#cbd5e1',
    marginBottom: 8,
  },
});
