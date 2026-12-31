import { Text, View, StyleSheet, Pressable, Button } from "react-native";

type TaskVisualProps = {
  //props in order to pass values from index.tsx
  title: string;
  dueDate: Date;
};

export default function TaskVisual({ title, dueDate }: TaskVisualProps) {
   return (
   <View style = {styles.container}>
   <Pressable onPress={console.log("test")}>
   <Text>
   {dueDate}
   {title}
   </Text>
   </Pressable>
   
   </View>
   )

}

const styles = StyleSheet.create({
  container: {  
    padding: 3,
    margin: 2,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 5,
  

  },


})
