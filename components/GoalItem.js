import { View, Text, StyleSheet, Pressable } from 'react-native';

function GoalItem({ itemData, onDeleteItem }) {
  return (
    <View style={styles.goalContainer}>
      <Pressable
        android_ripple={{ color: '#d3d3d3' }}
        style={({ pressed }) => pressed && styles.pressedItem}
        onPress={() => onDeleteItem(itemData.item.key)}
      >
        <View style={styles.goalItem}>
          <Text style={styles.goalText}>{itemData.item.text}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalContainer: {
    marginVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },
  goalItem: {
    backgroundColor: '#E6E6FA',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#aabbd1ff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  goalText: {
    fontSize: 16,
    color: '#2F4F4F',
    fontFamily: 'monospace',
  },
  pressedItem: {
    opacity: 0.6,
  },
});
