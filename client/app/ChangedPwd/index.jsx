import { View, Text, SafeAreaView, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import changed_pwd from '@/assets/images/changed-pwd.jpeg'
import { useRouter } from 'expo-router'

const ChangedPwdScreen = () => {
    const router = useRouter()
  return (
    <SafeAreaView>
        <View style={{flexDirection: 'column', gap: 8, marginTop: 10, alignItems: 'center'}}>
            <Text style={{fontSize: 22, fontFamily: 'serif', fontWeight: 'bold'}}>Password Changed!</Text>
            <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '500'}}>No worries anymore 🙂</Text>
        </View>
        <View style={{flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 50}}>
            <Image source={changed_pwd} style={{borderRadius: 20}} />
            <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: '200'}}>Your Password has been reset</Text>
            <Text style={{fontSize: 19, fontWeight: 'bold', fontFamily: 'serif'}}>Successfully!</Text>
        </View>
        <TouchableOpacity style={{backgroundColor: '#ADD8E6', width: '90%', borderRadius: 15, paddingHorizontal: 24, paddingVertical: 15, marginHorizontal: 18, marginTop: 30}} onPress={() => router.push('/')}>
            <Text style={{alignSelf: 'center', fontSize: 18, fontWeight: 'bold', fontFamily: 'serif'}}>Continue</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default ChangedPwdScreen