import React, { useEffect, useState } from 'react';
import { Button, NativeModules, StyleSheet, Text, View } from 'react-native';


const {MotionModule} = NativeModules;




const Motion = () => {
    const [data,setData] = useState();
    const [isRunning,setIsRunning] = useState(false);

    useEffect( () => {

        if(isRunning) {
         const data =   MotionModule.getCurrentMotion();
        console.log(data);
        setData(data);
        }
        
        
      
        
    },[isRunning]);


    const startListening = async () => {
        const data = await MotionModule.startTracking();
        return setIsRunning(data);
    }

    const stopListening = async () => {
        const data =  await MotionModule.stopTracking();
        if(data === true) {
            setIsRunning(false);
        }
    }

    return ( <View style={style.container}>
        {isRunning ? (<View>
        <Text>Motion Sensor Tracking</Text>
        <Text>X : {data.x}</Text>
        <Text>Y: </Text>
        <Text>Z : </Text>
        <Text>Magnitude : </Text>
        <Text>Shake Count : </Text> </View>) : null}
        
        <Button disabled={isRunning} title='Start listening' onPress={startListening} />
        <Button disabled={!isRunning} title='Stop listening' onPress={stopListening}/>
        
    </View>)
}

export default Motion;

const style = StyleSheet.create({
    container : {
        flex : 1
    }
})