import React, { useState } from 'react'
import { Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Checkbox } from 'expo-checkbox';
import user from '@/assets/images/user.png'
import mail from '@/assets/images/envelope.png'
import lock from '@/assets/images/lock.png'
import eye from '@/assets/images/eye.png'
import eye_slash from '@/assets/images/eye-slash.png'
import google from '@/assets/images/google.png'
import apple from '@/assets/images/apple.png'
import phone from '@/assets/images/phone.png'
import { useRouter } from 'expo-router';


const SignUpScreen = () => {

    const router = useRouter()

    const [showPassword, setShowPassword] = useState(false)
    const [isSelected, setIsSelected] = useState(false)

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView keyboardShouldPersistTaps='handled'>
            <SafeAreaView style={styles.container}>
                <View style={{flexDirection: 'column', alignItems: 'center', marginTop: 8, gap: 10}}>
                    <Text style={{fontSize: 22, fontFamily: 'serif', fontWeight: 'bold'}}>Let's Get Started!</Text>
                    <Text style={{fontSize: 18, fontFamily: 'serif'}}>Create an account to continue.</Text>
                </View>
                <View style={{flexDirection: 'column', gap:20, marginTop: 25}}>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#ccc', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 0, width: '90%', marginHorizontal: 18,}}>
                        <Image source={user}  />
                        <TextInput placeholder='Enter fullname' style={{fontSize: 17, fontFamily: 'serif', marginLeft: 2}} />
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#ccc', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 0, width: '90%', marginHorizontal: 18,}}>
                        <Image source={mail}  />
                        <TextInput placeholder='Enter email' style={{fontSize: 17, fontFamily: 'serif', marginLeft: 2}} />
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#ccc', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 0, width: '90%', marginHorizontal: 18,}}>
                        <Image source={phone}  />
                        <TextInput placeholder='Enter phone Number' style={{fontSize: 17, fontFamily: 'serif', marginLeft: 2}} />
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#d3d3d3', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 0, width: '90%', marginHorizontal: 18,}}>
                        <Image source={lock}  />
                        <TextInput placeholder='Enter pasword' style={{fontSize: 17, fontFamily: 'serif', marginLeft: 2}} secureTextEntry={!showPassword} />
                        <View style={{position: 'relative', left: '44%'}}>
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Image source={showPassword ? eye : eye_slash}/>
                        </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <View style={{flexDirection: 'row', marginTop: 30, marginLeft: 20, gap: 10}}>
                    <Checkbox value={isSelected} onValueChange={setIsSelected} />
                    <View style={{flexDirection: 'row', gap: 2}}>
                        <Text style={{fontSize: 17, fontFamily: 'serif'}}>I agree to the</Text>
                        <TouchableOpacity>
                            <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: 'bold'}}>Terms</Text>
                        </TouchableOpacity>
                        <Text style={{fontSize: 17, fontFamily: 'serif'}}>and</Text>
                        <TouchableOpacity>
                            <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: 'bold'}}>Privacy Policy.</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <TouchableOpacity style={{width: '80%', backgroundColor: '#ADD8E6', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 17, borderRadius: 100, marginTop: 30, marginHorizontal: 25}} onPress={() => router.push('/Verification')}>
                    <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: '900'}}>Register</Text>
                </TouchableOpacity>
                <View style={{flexDirection: 'row', alignItems: 'center', marginHorizontal: 10}}>
                <View style={{backgroundColor: '#ccc', flex: 1, height: 1}} />
                <Text style={{ marginVertical: 20, fontFamily: 'serif', fontWeight: 'bold', fontSize: 20}}>OR</Text>
                <View style={{backgroundColor: '#ccc', flex: 1, height: 1}} />
                </View>
                <View style={{flexDirection: 'row', gap: 20}}>
                <TouchableOpacity style={{flexDirection: 'row', gap:4, alignItems: 'center', backgroundColor: '#ccc', width: '35%', height: 60, borderRadius: 50, marginLeft: 25, paddingHorizontal: 25}}>
                    <Image source={google} style={{width: 20, height: 20}} />
                    <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '700'}}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{flexDirection: 'row', gap:4, alignItems: 'center', backgroundColor: '#ccc', width: '35%', height: 60, borderRadius: 50, marginLeft: 20, paddingHorizontal: 25}}>
                    <Image source={apple} style={{width: 20, height: 25}} />
                    <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '700'}}>Apple</Text>
                </TouchableOpacity>
                </View>
                <View style={{flexDirection: 'row', gap: 3, alignSelf: 'center', marginTop: 25}}>
                    <Text style={{fontSize: 19, fontFamily: 'serif'}}>Already have an account?</Text>
                    <TouchableOpacity onPress={() => router.push('/SignIn')}>
                        <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: 'bold'}}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    }
})

export default SignUpScreen