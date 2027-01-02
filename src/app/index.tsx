import { Text, View, StyleSheet, Pressable, Button } from "react-native";
import { useState, useEffect } from 'react';
import TaskPopup from './task-popup';
import TaskVisual from './task-visual';
import * as Crypto from 'expo-crypto';
import { InitializeDatabase } from './database/migrations';
import { getTasks, addTask, wipeTable } from './database/queries';

export default function Index() {
  const[isPressed, setIsPressed] = useState(false);
  const[typeTask, setTypeTask] = useState("");
  const[taskArr, setTaskArr] = useState(() =>
  Array.from({ length: 24 }, () => [])
);//initalize so .map doesn't break on start

  async function renderTasks() {
    await InitializeDatabase();
    const data = await getTasks();
    const newArr = Array.from({ length: 24 }, () => []); //24 empty arrays
    data.forEach(task => {
    const date = new Date(task.due_date);
      newArr[date.getHours()] = [...newArr[date.getHours()], task];
      //needs status and type later
      //newArr[index] = [...newArr[index], newObject];	 
    });
    setTaskArr(newArr);
    }
  
  useEffect(() => {
    renderTasks();
  }, []);

  function buttonRender(type) {
    setTypeTask(type);
    setIsPressed(true);
  }

  async function newTask(title, dueDate) {
    setIsPressed(false);//remove prompt from screen
    const id = Crypto.randomUUID();
    await addTask(id, title, dueDate.toISOString(), dueDate.getMinutes());// ISOString method makes sure string is being stored into SQL and not object
   renderTasks();
  }

  const timeArr = [];
  for(let i = 0; i < 24; i++) {
      let h = i.toString();
      if(i < 10) {
      h = "0" + i.toString();
    }
    timeArr.push(
    <View key={i}>
      <Text>{h}:00</Text>
        {(taskArr[i]).map(task => (
          <TaskVisual
            key={task.id}
            title={task.title}
            dueDate={new Date(task.due_date).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hourCycle: "h23"
              })}
          />
          ))}
		</View>
      )
    }

  return (
    <View style={styles.container}>
      <View style={styles.taskCreation}>
        <Button
        onPress={() => buttonRender("nonrepeating")}
        title="+ non-repeating task"
        color='black'
        />

        <Button
        onPress={wipeTable}
        title="wipe table"
        color="black"
        />
      </View>
      <View style={styles.overview}>
        <Text style={{ color: 'black', fontSize: 20 }}>overview</Text>
      </View>

      <View style={styles.timeBlock}>
        {timeArr}
      </View>
      {isPressed ? <TaskPopup onValueChange={newTask} /> : null}
    </View>

  );
}
const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  taskCreation: {
    flexDirection: 'row',
    position: "absolute",
    top: 110,
  },
  overview: {
    position: "absolute",
    top: 190,
  },
  timeBlock: {
    width: '85%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  }
})
