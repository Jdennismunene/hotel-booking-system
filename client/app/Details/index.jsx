import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import gallery1 from '@/assets/images/gallery1.jpeg'
import { Image } from 'react-native'
import arrow from '@/assets/images/arrow-left.png'
import { useRouter } from 'expo-router'
import heart from '@/assets/images/heart.png'

const DetailsScreen = () => {
    const router = useRouter()
  return (
    <ScrollView>
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
        <View style={{position: 'relative', borderBottomLeftRadius: 20, borderBottomRightRadius: 20, overflow: 'hidden'}}>
            <Image source={gallery1} style={{width: '100%', height: 280}} />
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', position: 'absolute', top: 40, gap: '40%', marginHorizontal: 8}}>
            <TouchableOpacity style={{backgroundColor: '#fff', borderRadius: 100, padding: 5}} onPress={() => router.push("/(tabs)/Home")}>
                <Image source={arrow}/>
            </TouchableOpacity>
            <Text style={{fontSize: 23, fontWeight: 'bold', color: '#000'}}>Details</Text>
        </View>
        <View style={{marginTop: 10}}>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 10}}>
                <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: 'bold'}}>Oasis Hotel</Text>
                <Image source={heart}/>
            </View>
            <Text style={{marginHorizontal: 10, fontSize: 17, fontWeight: '400'}}>Voi, Town</Text>
        </View>
        <View style={{marginTop: 10, marginHorizontal: 10}}>
            <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: 'bold'}}>Facilities</Text>
        </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default DetailsScreen