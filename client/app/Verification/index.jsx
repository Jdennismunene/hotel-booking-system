import { View, Text, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import del from '@/assets/images/x.png'

const VerificationScreen = () => {
    const router = useRouter()
    const [code, setCode] = useState(["", "", "", ""])

    const handleKey = (digit) => {
        const newCode = [...code]
        const index = newCode.findIndex(c => c === '')
        if(index !== -1) {
            newCode[index] = digit;
            setCode(newCode)
        }
    }

    const handleBackSpace = () => {
        const newCode = [...code];
        const index = newCode.findLastIndex(c => c !== '')
        if(index !== -1) {
            newCode[index] = '';
            setCode(newCode)
        }
    }
  return (
    <KeyboardAvoidingView behavior={Platform.OS ? 'padding' : 'height'}>
    <ScrollView keyboardShouldPersistTaps='handled'>
    <SafeAreaView style={{flex: 1}}>
        <View style={{flexDirection: 'column', gap: 8, marginTop: 10, alignItems: 'center'}}>
            <Text style={{fontSize: 22, fontWeight: 'bold', fontFamily: 'serif'}}>Verify your account!</Text>
            <Text style={{fontSize: 18, fontWeight: '200', fontFamily: 'serif'}}>We have sent the verification code to.</Text>
            <Text style={{fontSize: 17}}>Email</Text>
        </View>

        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 20, marginVertical: 15,}}>
            {code.map((digit, index) => (
                <View key={index} style={{width: 50, height: 50, borderWidth: 1.5, borderRadius: 10, alignItems: 'center', justifyContent: 'center'}}>
                    <Text style={{fontSize: 17, fontWeight: '600'}}>{digit}</Text>
                </View>
            ))}
        </View>
        <View style={{flexDirection: 'row', alignSelf: 'center', gap: 4, marginTop: 10}}>
            <Text style={{fontSize: 16, fontFamily: 'serif', fontWeight: '200'}}>Didn't receive code?</Text>
            <TouchableOpacity>
                <Text style={{fontSize: 16, fontFamily: 'serif', fontWeight: 'bold'}}>Resend Code</Text>
            </TouchableOpacity>
        </View>
        <TouchableOpacity style={{backgroundColor: '#ADD8E6', width: '90%', borderRadius: 15, paddingHorizontal: 24, paddingVertical: 15, marginHorizontal: 18, marginTop: 20}} onPress={() => router.push('/Congrats')}>
            <Text style={{alignSelf: 'center', fontSize: 18, fontWeight: 'bold', fontFamily: 'serif'}}>Continue</Text>
        </TouchableOpacity>
        <View style={{flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 20}}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num, i) => (
                <TouchableOpacity key={i} onPress={() => handleKey(num.toString())} style={{width: 60, height: 60, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderRadius: 10, borderColor: 'gray', margin: 20,}}>
                    <Text style={{fontSize: 20, fontWeight: 'bold',}}>{num}</Text>
                </TouchableOpacity>
            ))}
        </View>
        <TouchableOpacity onPress={handleBackSpace} style={{position: 'relative', left: '68%', bottom: '10%', borderWidth: 2, borderBlockColor: 'gray', width: '16%', borderRadius: 100}}>
            <Image source={del} style={{width: 50, height: 50}} />
        </TouchableOpacity>
    </SafeAreaView>
    </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default VerificationScreen