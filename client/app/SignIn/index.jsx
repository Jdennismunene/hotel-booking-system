import React, { useState } from 'react'
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, View, Text, Image, TextInput, TouchableOpacity } from 'react-native'
import mail from '@/assets/images/envelope.png'
import lock from '@/assets/images/lock.png'
import eye from '@/assets/images/eye.png'
import eye_slash from '@/assets/images/eye-slash.png'
import google from '@/assets/images/google.png'
import apple from '@/assets/images/apple.png'
import Checkbox from 'expo-checkbox'
import { useRouter } from 'expo-router'

const SignInScreen = () => {
    const router = useRouter()
    const [ShowPassword, setShowPassword] = useState(false)
    const [isSelected, setIsSelected] = useState(false)
  return (
    <KeyboardAvoidingView behavior={Platform.OS ? 'padding' : 'height'}>
        <ScrollView keyboardShouldPersistTaps='handled'>
            <SafeAreaView style={{flex: 1}}>
                <View style={{flexDirection: 'column', gap: 8, marginTop: 10, alignItems: 'center'}}>
                    <Text style={{fontSize: 22, fontWeight: 'bold', fontFamily: 'serif'}}>Welcome Back!</Text>
                    <Text style={{fontSize: 18, fontFamily: 'serif'}}>Sign In to continue..</Text>
                </View>
                <View style={{flexDirection: 'column', gap: 25, marginTop: 50}}>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#ccc', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 0, width: '90%', marginHorizontal: 18}}>
                        <Image source={mail}/>
                        <TextInput placeholder='Enter email' style={{fontSize: 17, fontFamily: 'serif', marginLeft: 2}} />
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#ccc', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 0, width: '90%', marginHorizontal: 18}}>
                        <Image source={lock}/>
                        <TextInput placeholder='Enter password' style={{fontSize: 17, fontFamily: 'serif', marginLeft: 2}} secureTextEntry={!ShowPassword} />
                        <TouchableOpacity onPress={() => setShowPassword(!ShowPassword)} style={{position: 'relative', left: '43%'}}>
                            <Image source={ShowPassword ? eye : eye_slash}/>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={{flexDirection: 'row', gap: '25%', marginHorizontal: 20, marginTop: 20}}>
                    <View style={{flexDirection: 'row', gap: 4}}>
                        <Checkbox value={isSelected} onValueChange={setIsSelected}/>
                        <Text style={{fontSize: 15, fontFamily: 'serif', fontWeight: '500',}}>Remember Me</Text>
                    </View>
                    <TouchableOpacity onPress={() => router.push('/ForgotPwd')}>
                        <Text style={{fontSize: 16, fontFamily: 'serif', fontWeight: 'bold',}}>Forgot Password?</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={{width: '90%', backgroundColor: '#ADD8E6', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 17, borderRadius: 100, marginTop: 30, marginHorizontal: 25}}>
                    <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: '900'}}>Sign In</Text>
                </TouchableOpacity>
                <View style={{flexDirection: 'row', alignItems: 'center', marginHorizontal: 10}}>
                    <View style={{backgroundColor: '#ccc', flex: 1, height: 1}} />
                    <Text style={{ marginVertical: 20, fontFamily: 'serif', fontWeight: 'bold', fontSize: 20}}>OR</Text>
                    <View style={{backgroundColor: '#ccc', flex: 1, height: 1}} />
                </View>
                <View style={{flexDirection: 'row', gap: 20, marginTop: 20}}>
                    <TouchableOpacity style={{flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: '#ccc', width: '35%', height: 60, borderRadius: 50, marginLeft: 25, paddingHorizontal: 25}}>
                        <Image source={google} style={{width: 20, height: 20}} />
                        <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '700'}}>Google</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: '#ccc', width: '35%', height: 60, borderRadius: 50, marginLeft: 20, paddingHorizontal: 25}}>
                        <Image source={apple} style={{width: 20, height: 25}} />
                        <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '700'}}>Apple</Text>
                    </TouchableOpacity>
                </View>
                <View style={{flexDirection: 'row', gap: 4, alignSelf: 'center', marginTop: 50}}>
                    <Text style={{fontSize: 19, fontFamily: 'serif'}}>Don't have an account?</Text>
                    <TouchableOpacity onPress={() => router.push('/SignUp')}>
                        <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: 'bold'}}>Register</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default SignInScreen