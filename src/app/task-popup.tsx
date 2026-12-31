import { Text, View, StyleSheet, Pressable, Button, TextInput } from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import {useState} from 'react';
export default function TaskPopup({onValueChange}) { //{} around onValueChange is object destructuring: Don't have to call props.xyz
  const[date, setDate] = useState(new Date()); //native JS object const[text, setText] = useState("");
  const[text, setText] = useState("");
  function inputDate(event,dateSelection) {
    if(dateSelection) {
    setDate(dateSelection);
    }

  }
  function handleSubmit(){
  onValueChange(text, date);
  }
   return (
    <View style={{
	    position: 'absolute',
	    top: 0,
	    bottom: 0,
	    left: 0,
	    right: 0,
	    flex: 1,
	    justifyContent: 'center',
	    alignItems: 'center',
	    zIndex: 100,
    }}>
      <View style = {{
	      borderWidth: 1,
	    borderRadius: 5,
	    padding: 20,
	    alignItems: 'center'
      }}>
      <TextInput
      style = {styles.textbox}
      placeholder="title"
      placeholderTextColor='black'
      value={text}
      onChangeText={(value) => setText(value)}
      />
      <DateTimePicker
      	value = {date}
	mode = "time"
	display = "spinner"
	textColor="black"
	onValueChange = {inputDate}
      />

      <Pressable
      style = {{
	      width: 150, 
	      height: 50,
	      justifyContent: 'center',
	      alignItems: 'center',
	      borderRadius: 5,
	      marginTop: 15,
	      borderWidth: 1,
      }}
      onPress={handleSubmit}
>
<Text>Submit</Text>
</Pressable>
</View>
      </View>

  );
}

const styles = StyleSheet.create({
    textbox: {
      padding: 5,
      margin: 5,
      borderWidth: 1,
      borderColor: 'black',
      borderRadius: 5,
      paddingHorizontal: 10,
      paddingVertical: 5,
      width: 250,
      height: 50,
      fontSize: 15,
      
    },

})

