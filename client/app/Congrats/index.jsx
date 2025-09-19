import { View, Text, SafeAreaView, Image } from 'react-native'
import React from 'react'
import Congrats_img from '@/assets/images/congrats-image.jpg'
import { TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'

const CongratsScreen = () => {
    const router = useRouter()
  return (
    <SafeAreaView style={{flexDirection: 'column', flex: 1,  alignItems: 'center', justifyContent: 'center'}}>
        <View style={{flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
            <Image source={Congrats_img} style={{width: 200, height: 200, borderRadius: 10}} />
            <Text style={{fontSize: 25, fontFamily: 'serif', fontWeight: 'bold'}}>Congratulation.</Text>
            <Text style={{fontSize: 18, fontFamily: 'serif', marginHorizontal: 8}}>Your account creation is complete. Please click the button below and get to enjoy best of our hotels in Voi.</Text>
        </View>
        <TouchableOpacity style={{backgroundColor: '#ADD8E6', width: '90%', borderRadius: 15, paddingHorizontal: 24, paddingVertical: 15, marginHorizontal: 18, marginTop: 30}} onPress={() => router.push("/(tabs)/Home")}>
            <Text style={{alignSelf: 'center', fontSize: 18, fontWeight: 'bold', fontFamily: 'serif'}}>Get Started</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default CongratsScreen