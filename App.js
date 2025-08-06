import React, { useState, useEffect } from 'react';
import { Text, SafeAreaView, StyleSheet, View, FlatList, Button } from 'react-native';
import ColorButton from './components/ColorButton';

const COLORS = ['Red', 'Green', 'Blue', 'Yellow', 'Purple', 'Orange', 'Cyan'];

export default function App() {
  const [targetColor, setTargetColor] = useState('');
  const [guessHistory, setGuessHistory] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    resetGame();
  }, []);

  const handleGuess = (color) => {
    if (gameOver) return;
    const newAttempts = attempts + 1;
    if (color === targetColor) {
      setFeedback(`Correct! You guessed it in ${newAttempts} ${newAttempts === 1 ? 'try' : 'tries'}.`);
      setGameOver(true);
      setGuessHistory([...guessHistory, { color, hint: 'Correct!' }]);
    } else {
      const direction = color.localeCompare(targetColor);
      const hint = direction < 0
        ? 'Try a color that comes later alphabetically.'
        : 'Try a color that comes earlier alphabetically.';
      setFeedback(hint);
      setGuessHistory([...guessHistory, { color, hint }]);
      setAttempts(newAttempts);
    }
  };

  const resetGame = () => {
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    setTargetColor(randomColor);
    setGuessHistory([]);
    setFeedback('');
    setAttempts(0);
    setGameOver(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Color Guesser</Text>
      <View style={styles.buttonContainer}>
        {COLORS.map((color) => (
          <ColorButton
            key={color}
            color={color}
            onPress={() => handleGuess(color)}
            disabled={gameOver}
          />
        ))}
      </View>
      <Text style={styles.feedback}>{feedback}</Text>
      <Text style={styles.historyTitle}>Guess History:</Text>
      <FlatList
        data={guessHistory}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={({ item, index }) => (
          <Text style={styles.historyItem}>
            {index + 1}. {item.color} - {item.hint}
          </Text>
        )}
        style={styles.historyList}
      />
      <View style={styles.resetButton}>
        <Button title="Reset Game" onPress={resetGame} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: '#ecf0f1',
    padding: 16,
  },
  title: {
    marginTop: 24,
    marginBottom: 16,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  buttonContainer: {
    marginBottom: 24,
  },
  feedback: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginVertical: 12,
    color: '#0077b6',
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    color: '#333',
  },
  historyList: {
    maxHeight: 180,
    marginBottom: 16,
  },
  historyItem: {
    fontSize: 16,
    marginVertical: 2,
    color: '#222',
  },
  resetButton: {
    marginTop: 16,
    alignSelf: 'center',
    width: 160,
  },
});
