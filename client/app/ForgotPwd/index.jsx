import { View, Text, SafeAreaView, Image } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import mail from '@/assets/images/envelope.png'
import phone from '@/assets/images/phone.png'
import { useRouter } from 'expo-router'

const ForgotPwdScreen = () => {
    const router = useRouter()
  return (
    <SafeAreaView style={{flex: 1}}>
        <View style={{flexDirection: 'column', alignItems: 'center', marginTop: 10, gap: 8}}>
            <Text style={{fontSize: 22, fontFamily: 'serif', fontWeight: 'bold'}}>Forgot Password</Text>
            <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '300', marginHorizontal: 4}}>Select which contact details should we use to reset your password.</Text>
        </View>
        <View style={{marginTop: 40, flexDirection: 'column', gap: 30}}>
            <TouchableOpacity style={{backgroundColor: '#d3d3d3', width: '90%', marginHorizontal: 15, borderWidth: 1, borderRadius: 10, flexDirection: 'row', paddingVertical: 17, alignItems: 'center', gap: 10, paddingHorizontal: 20}}>
                <Image source={mail}/>
                <View>
                    <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '800'}}>Email</Text>
                    <Text style={{fontSize: 16}}>Send to your email.</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={{backgroundColor: '#d3d3d3', width: '90%', marginHorizontal: 15, borderWidth: 1, borderRadius: 10, flexDirection: 'row', paddingVertical: 17, alignItems: 'center', gap: 10, paddingHorizontal: 20}}>
                <Image source={phone}/>
                <View>
                    <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '800'}}>Phone</Text>
                    <Text style={{fontSize: 16}}>Send to your phone number.</Text>
                </View>
            </TouchableOpacity>
        </View>
        <TouchableOpacity style={{backgroundColor: '#ADD8E6', width: '90%', paddingVertical: 17, paddingHorizontal: 24, borderRadius: 10, marginTop: 40, marginHorizontal: 15}} onPress={() => router.push('/ResetPwd')}>
            <Text style={{alignSelf: 'center', fontSize: 18, fontWeight: 'bold', fontFamily: 'serif'}}>Continue</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default ForgotPwdScreen