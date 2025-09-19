import { View, Text, SafeAreaView, Image, TextInput, KeyboardAvoidingView, Platform, ScrollView, Modal } from 'react-native'
import React, { useState } from 'react'
import lock from '@/assets/images/lock.png'
import eye from '@/assets/images/eye.png'
import eye_slash from '@/assets/images/eye-slash.png'
import { TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'

const ResetPwdScreen = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  return (
    <KeyboardAvoidingView behavior={Platform.OS ? 'padding' : 'height'}>
    <ScrollView keyboardShouldPersistTaps='handled'>
    <SafeAreaView style={{flex: 1}}>
        <View style={{flexDirection: 'column', gap: 8, marginTop: 10, alignItems: 'center'}}>
            <Text style={{fontSize: 22, fontFamily: 'serif', fontWeight: 'bold'}}>Reset Your Password</Text>
            <Text style={{fontSize: 17, fontWeight: '500', fontFamily: 'serif'}}>Create your new password..</Text>
        </View>
        <View style={{marginTop: 40, flexDirection: 'column', gap: 25}}>
          <View style={{flexDirection: 'row', backgroundColor: '#ccc', width: '90%', marginHorizontal: 18, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center', borderRadius: 10, gap: 4}}>
            <Image source={lock}/>
            <TextInput placeholder='Enter new password' secureTextEntry={!showPassword} style={{fontSize: 17, fontFamily: 'serif'}} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{position: 'relative', left: '30%'}}>
              <Image source={showPassword ? eye : eye_slash}/>
            </TouchableOpacity>
          </View>
          <View style={{flexDirection: 'row', backgroundColor: '#ccc', width: '90%', marginHorizontal: 18, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center', borderRadius: 10, gap: 4}}>
            <Image source={lock}/>
            <TextInput placeholder='Confirm password' secureTextEntry={!showPassword} style={{fontSize: 17, fontFamily: 'serif'}} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{position: 'relative', left: '34%'}}>
              <Image source={showPassword ? eye : eye_slash}/>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={{backgroundColor: '#ADD8E6', width: '90%', borderRadius: 15, paddingHorizontal: 24, paddingVertical: 15, marginHorizontal: 18, marginTop: 40}} onPress={() => setModalVisible(true)}>
          <Text style={{alignSelf: 'center', fontSize: 17, fontFamily: 'serif', fontWeight: '800'}}>Reset Password</Text>
        </TouchableOpacity>
        <Modal visible={modalVisible} transparent animationType='slide'>
          <View style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end'}}>
            <View style={{backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 90, alignItems: 'center'}}>
            <Image source={lock} style={{backgroundColor: '#ccc', padding: 30, borderRadius: 50, marginBottom: 10}} />
            <Text style={{fontSize: 20, fontFamily: 'serif', fontWeight: 'bold'}}>Password Reset!</Text>
            <TouchableOpacity onPress={() => router.push('/ChangedPwd')} style={{backgroundColor: '#ADD8E6', width: '100%', paddingHorizontal: 24, paddingVertical: 15, borderRadius: 100, marginTop: 20}}>
            <Text style={{alignSelf: 'center', fontSize: 17, fontFamily: 'serif', fontWeight: '800'}}>Done</Text>
          </TouchableOpacity>
          </View>
          </View>
        </Modal>
    </SafeAreaView>
    </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default ResetPwdScreen