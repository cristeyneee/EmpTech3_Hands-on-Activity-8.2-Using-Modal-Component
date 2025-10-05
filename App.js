import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  Alert,
  Pressable,
  Modal,
  Button,
} from 'react-native';
import { useState } from 'react';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';
import { MaterialIcons } from '@expo/vector-icons';

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [showWarningModal, setShowWarningModal] = useState(false); // 👈 For Task 2 modal

  // 🧭 Add Goal Handler
  function addGoalHandler(enteredGoalText) {
    if (enteredGoalText.trim().length === 0) return;
    setCourseGoals((currentGoals) => {
      const updatedGoals = [
        ...currentGoals,
        { text: enteredGoalText, key: Math.random().toString() },
      ];

      // 👇 Task 2: If more than 5 goals, show a warning modal
      if (updatedGoals.length > 5) {
        setShowWarningModal(true);
      }

      return updatedGoals;
    });
  }

  // 🧭 Delete Goal Handler (with confirmation alert)
  function deleteGoalHandler(id) {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this goal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            setCourseGoals((currentGoals) =>
              currentGoals.filter((goal) => goal.key !== id)
            );
          },
        },
      ],
      { cancelable: true }
    );
  }

  // 🧭 Task 1: Show popup when user icon is clicked
  function handleUserIconPress() {
    Alert.alert('Welcome!', 'Hello there! Welcome to the Goal List App 👋');
  }

  return (
    <View style={styles.appContainer}>
      {/* ⚠️ Task 2: Modal Warning for Too Many Goals */}
      <Modal visible={showWarningModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>
              ⚠️ You have added more than 5 goals! Don’t overwhelm yourself.
            </Text>
            <Button title="Okay" onPress={() => setShowWarningModal(false)} />
          </View>
        </View>
      </Modal>

      {/* 👤 Task 1: User Icon */}
      <View style={styles.headerContainer2}>
        <Pressable onPress={handleUserIconPress}>
          <MaterialIcons name="person" size={28} color="#2F4F4F" />
        </Pressable>
      </View>

      {/* 🖼 Header Image */}
      <Image
        source={require('./assets/Zayne_Life_Chibi.webp')}
        style={styles.headerImage}
      />

      {/* 📝 Title */}
      <View style={styles.headerContainer}>
        <Text style={styles.title}>My Course Goal/s</Text>
      </View>

      {/* 🧩 Input Section */}
      <GoalInput onAddGoal={addGoalHandler} />

      {/* 📜 Goal List */}
      <View style={styles.goalListContainer}>
        <FlatList
          data={courseGoals}
          keyExtractor={(item) => item.key}
          renderItem={(itemData) => (
            <GoalItem itemData={itemData} onDeleteItem={deleteGoalHandler} />
          )}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#F0F8FF',
    alignItems: 'center',
  },
  headerImage: {
    width: 75,
    height: 75,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: 'monospace',
    color: '#2F4F4F',
    marginBottom: 20,
  },
  goalListContainer: {
    flex: 5,
    width: '100%',
    paddingTop: 10,
  },
  headerContainer2: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  // ⚠️ Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    color: '#2F4F4F',
    marginBottom: 10,
    textAlign: 'center',
  },
});
