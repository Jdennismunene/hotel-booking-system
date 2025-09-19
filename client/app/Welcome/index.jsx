import { useRouter } from 'expo-router'
import React, { useEffect, useRef, useState } from 'react'
import { Dimensions, FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { View } from 'react-native'
import { slides } from '../../assets/assets'
import arrow from '@/assets/images/arrow-right.png'

const { width } = Dimensions.get('window')

const WelcomeScreen = () => {
    const router = useRouter()

    const [currentSlide, setCurrentSlide] = useState(0)
    const [userInterracted, setUserInterracted] = useState(false)
    const flatListRef = useRef()

    const handleScroll = (e) => {
        const slideIndex = Math.round(e.nativeEvent.contentOffset.x / width);
        setCurrentSlide(slideIndex)
        setUserInterracted(true)
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            const nextIndex = (currentSlide + 1) % slides.length;
            flatListRef.current.scrollToIndex({index: nextIndex, animated: true})
            setCurrentSlide(nextIndex)
        }, 5000)
        return () => clearTimeout(timer)
    }, [currentSlide])

  return (
    <SafeAreaView style={styles.container}>
        <FlatList data={slides} ref={flatListRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={handleScroll}
         keyExtractor={(item) => item.id} renderItem={({item}) => (
            <View style={styles.slider}>
                    <Image source={item.image} resizeMode='contain' style={styles.Image}/>
                <View style={{position: 'relative', bottom: '15%', flexDirection: 'column', gap: 6}}>
                    <Text style={{fontSize: 25, fontFamily: 'serif', fontWeight: 'bold', alignSelf: 'center', maxWidth: 'auto'}}>{item.text1}</Text>
                    <Text style={{fontSize: 18, }}>{item.text}</Text>
                </View>

            </View>
         )}
        />
        <View style={{flexDirection: 'row', justifyContent: 'center', position: 'relative', bottom: '22%'}}>
            {slides.map((_, index) => (
                <View key={index} style={[{width: 10, height: 10, borderRadius: 5, backgroundColor: '#ccc', marginHorizontal: 5, position: 'relative', top: 40, }, currentSlide === index && {backgroundColor: 'green'}]}/>
            ))}
        </View>
        {currentSlide === slides.length - 1 ? (
            <>
            <TouchableOpacity style={{backgroundColor: '#ADD8E6', paddingHorizontal: 24, paddingVertical: 15, position:'relative', bottom: '10%', width: '80%', borderRadius: 100}} onPress={() => router.push("/SignUp")}>
                <Text style={{fontSize: 20, fontFamily: 'serif', fontWeight: 'bold', alignSelf: 'center'}}>Register</Text>
            </TouchableOpacity>
            <View style={{flexDirection: 'row', position: 'relative', bottom: '8%', gap: 2}}>
                <Text style={{fontSize: 19, fontFamily: 'serif'}}>Already Have an account ?</Text>
                <TouchableOpacity onPress={() => router.push("/SignIn")}>
                    <Text style={{fontSize: 19, fontWeight: 'bold', fontFamily: 'serif'}}>Sign In</Text>
                </TouchableOpacity>
            </View>
            </>
        ) : (
            <>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: '65%', position: 'relative', bottom: '21%', justifyContent: 'space-between'}}>
            <TouchableOpacity onPress={() => flatListRef.current.scrollToIndex({index: currentSlide + 1})}>
                <Text style={{fontSize: 22, fontWeight: '800'}}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => flatListRef.current.scrollToIndex({index: currentSlide + 1})} style={{backgroundColor: '#ADD8E6', borderRadius: 100, }}>
                <Image source={arrow} resizeMode='contain' style={{width: 50, height: 50}}/>
            </TouchableOpacity>
            </View>
            </>
        ) }
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    slider: {
        flex: 1,
        flexDirection: 'column', 
        padding: 30,
        alignItems: 'center',
        justifyContent: 'space-evenly'
    },
    Image: {
        width: 300,
        height: 300,
        borderRadius: 30
    }
})

export default WelcomeScreen