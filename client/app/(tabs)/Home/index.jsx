import { View, Text, KeyboardAvoidingView, ScrollView, SafeAreaView, Platform, Image, TouchableOpacity, FlatList } from 'react-native'
import React, { useRef } from 'react'
import User from '@/assets/images/user4.jpg'
import notification from '@/assets/images/bell.png'
import location from '@/assets/images/location.png'
import home from '@/assets/images/home.png'
import user from '@/assets/images/user.png'
import calendar from '@/assets/images/calendar.png'
import { OfferList, PopularHotels } from '../../../assets/assets'
import { useRouter } from 'expo-router'


const HomeScreen = () => {
    const flatListRef = useRef()
    const router = useRouter()
  return (
    <KeyboardAvoidingView behavior={Platform.OS ? 'padding' : 'height'}>
                <View style={{backgroundColor: '#fff', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, marginTop: 50, padding: 20, flexDirection: 'row', gap: 7, alignItems: 'center', position: 'absolute', top: 0, right: 0, zIndex: 1, width: '94%', marginHorizontal: 10, borderRadius: 10}}>
                    <Image source={User} style={{width: 60, height: 60, borderRadius: 100}} />
                    <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <View style={{flexDirection: 'column', gap: 1}}>
                        <Text style={{fontSize: 16, fontFamily: 'serif', fontWeight: '300'}}>Find Hotels near,</Text>
                        <Text style={{fontSize: 19, fontFamily: 'serif', fontWeight: 'bold'}}>Voi, Taita</Text>
                    </View>
                    <TouchableOpacity style={{position: 'relative', left: '64%'}}>
                        <Image source={notification}  />
                    </TouchableOpacity>
                    </View>
                </View>
                <ScrollView contentContainerStyle={{paddingTop: 150}}>
                <View style={{backgroundColor: '#fff', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, marginTop: 15, padding: 20, marginHorizontal: 10, borderRadius: 10, flexDirection: 'column', gap: 10}}>
                    <View style={{flexDirection: 'row', gap: 5, alignItems: 'center', backgroundColor: '#ccc', padding: 12, borderRadius: 10}}>
                        <Image source={location}/>
                        <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: '700'}}>Voi, Taita</Text>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10, justifyContent: 'space-between'}}>
                        <View style={{flexDirection: 'row', gap: 3, alignItems: 'center', backgroundColor: '#ccc', width: '48%', padding: 10, borderRadius: 10}}>
                            <Image source={calendar}/>
                            <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: '600'}}>09/06/25</Text>
                        </View>
                        <View style={{flexDirection: 'row', gap: 3, alignItems: 'center', backgroundColor: '#ccc', width: '48%', padding: 10, borderRadius: 10}}>
                            <Image source={calendar}/>
                            <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: '600'}}>12/06/25</Text>
                        </View>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10, justifyContent: 'space-between'}}>
                        <View style={{flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: '#ccc', width: '48%', padding: 10, borderRadius: 10}}>
                            <Image source={user}/>
                            <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: '600'}}>1 Guest</Text>
                        </View>
                        <View style={{flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: '#ccc', width: '48%', padding: 10, borderRadius: 10}}>
                            <Image source={home}/>
                            <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: '600'}}>1 Room</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={{backgroundColor: '#ADD8E6', paddingVertical: 15, borderRadius: 100, marginTop: 10}}>
                        <Text style={{fontSize: 18, alignSelf: 'center', fontFamily: 'serif', fontWeight: '700'}}>Find Hotel</Text>
                    </TouchableOpacity>
                </View>
                <View style={{marginTop: 10}}>
                    <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 10,}}>
                        <Text style={{fontSize: 20, fontFamily: 'serif', fontWeight: 'bold'}}>Popular Hotel</Text>
                        <TouchableOpacity>
                            <Text style={{fontSize: 20, fontFamily: 'serif', fontWeight: '500',}}>View All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList data={PopularHotels} ref={flatListRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} keyExtractor={(item) => item.id} renderItem={({item}) => (
                        <TouchableOpacity style={{backgroundColor: '#fff', width:  200, height: 250, marginRight: 12, marginLeft: 16, borderRadius: 10, marginTop: 12, marginBottom: 10, shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5}} onPress={() => router.push("/Details")}>
                            <Image source={item.image} style={{width: '200', height: 150, borderRadius: 8}}/>
                            <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: 'bold', marginHorizontal: 5, marginTop: 5}}>{item.title}</Text>
                            <Text style={{fontSize: 16, fontFamily: 'serif', fontWeight: '400', marginHorizontal: 5, marginTop: 5}}>{item.text}</Text>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 5, marginTop: 5}}>
                                <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: 'bold', marginHorizontal: 5}}>{item.price}</Text>
                                <TouchableOpacity>
                                    <Image source={item.image2}/>
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    )}/>
                </View>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 10, marginTop: 10}}>
                    <Text style={{fontSize: 20, fontFamily: 'serif', fontWeight: 'bold'}}>Your Offer List</Text>
                    <TouchableOpacity>
                        <Text style={{fontSize: 20, fontFamily: 'serif', fontWeight: '500',}}>View All</Text>
                    </TouchableOpacity>
                </View>
                <FlatList data={OfferList} ref={flatListRef} keyExtractor={(item) => item.id} renderItem={({item}) => (
                    <TouchableOpacity style={{width: 340, height: 150, backgroundColor: '#ccc', marginBottom: 12, marginHorizontal: 10, borderRadius: 10, flexDirection: 'row', gap: 5, marginTop: 10}}>
                        <Image source={item.image} style={{width: 150, height: 150, borderRadius: 10}} />
                        <View style={{flexDirection: 'column', gap: 10}}>
                            <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: 'bold', marginHorizontal: 5, marginTop: 5}}>{item.title}</Text>
                            <Text style={{fontSize: 17, fontFamily: 'serif', fontWeight: '400', marginHorizontal: 5, marginTop: 5}}>{item.text}</Text>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5}}>
                                <Text style={{fontSize: 18, fontFamily: 'serif', fontWeight: 'bold', marginHorizontal: 5}}>{item.price}</Text>
                                <TouchableOpacity>
                                    <Image source={item.image2} style={{position: 'relative', left: 30}} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}/>
                </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default HomeScreen