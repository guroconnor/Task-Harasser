import { Text, View, StyleSheet, Pressable, Button } from "react-native";
import {useState} from 'react';
import TaskPopup from './task-popup';
import TaskVisual from './task-visual';
import * as Crypto from 'expo-crypto';
export default function Index() {
  const[isPressed, setIsPressed] = useState(false);
  const[typeTask, setTypeTask] = useState("");
  const[taskArr, setTaskArr] = useState(() => {
    let dummyArr = [];
    for(let i = 0; i < 24; i++){
      dummyArr.push([]);
    }
    return dummyArr;
    });//Initialize arr for each hour

  function buttonRender(type) {
    setTypeTask(type);
    setIsPressed(true);
  }

  function mergeSortByMinutes(arr) {
    //base case
    if (arr.length <= 1) {
      return(arr);
    }
    let mid = Math.floor(arr.length / 2);
    //splice(startingindex, howmanytoberemoved)
    let sortedLeft = mergeSortByMinutes(arr.toSpliced(mid, arr.length));
    let sortedRight = mergeSortByMinutes(arr.toSpliced(0, mid));

    return merge(sortedLeft, sortedRight);
  }

  function merge(leftArr, rightArr) {
    //change to two pointers later(more efficient)
    let newArr = [];
    while(leftArr.length != 0 && rightArr.length != 0) {
      if(leftArr[0].dueDate.getMinutes() > rightArr[0].dueDate.getMinutes()) {
        newArr.push(rightArr[0]);
        rightArr.splice(0, 1);
      }
      else {
        newArr.push(leftArr[0]);
        leftArr.splice(0, 1);
      }
    }
    if(leftArr.length > 0) {
      newArr.push(...leftArr);
    }
    if (rightArr.length > 0) {
      newArr.push(...rightArr);
    }
    return newArr
  }

  function newTask(title, dueDate) {
    setIsPressed(false);//remove prompt from screen
    const id = Crypto.randomUUID();
    const hourIdx = dueDate.getHours();
    setTaskArr(prev =>
    {
      const newArr = [...prev];
      newArr[hourIdx] = [...newArr[hourIdx], { id: id, title: title, dueDate: dueDate }];
      //object needs status and type later
      //newArr[index] = [...newArr[index], newObject];
      //only sort arr that has been appended
      newArr[hourIdx] = mergeSortByMinutes(newArr[hourIdx]);
      return newArr;
	  }); //setTaskArr(prev objects + new object at hourIdx)
	}

  const timeArr = [];
  for(let i = 0; i < 24; i++) {
    let h = i.toString();
    if(h < 10) {
      h = "0" + h;
    }
    timeArr.push(
    <View>
      <Text>{h}:00</Text>
        {(taskArr[i]).map(task => (
          <TaskVisual
            key={task.id}
            title={task.title}
            dueDate={task.dueDate.toLocaleTimeString("en-US", {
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
        onPress={() => buttonRender("repeating")}
        title="+ recurring task"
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
