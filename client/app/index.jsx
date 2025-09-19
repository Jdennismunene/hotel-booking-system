import { Image, SafeAreaView, StyleSheet, Text } from "react-native";
import "../global.css"
import logo from '@/assets/images/hotel-logo.jpg'
import { useRouter } from "expo-router";
import { useEffect } from "react";

const SplashScreen = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/Welcome');
    }, 5000)
    return () => clearTimeout(timer)
  }, [])
  return (
    <SafeAreaView style={styles.container}>
      <Image source={logo} style={styles.logo}/>
      <Text style={styles.title}>Check In To Comfort.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#F5F5DC'
  },
  logo: {
    width: 300,
    height: 300,
    borderRadius: 100
  },
  title: {
    fontSize: 22,
    fontFamily: 'serif',
  }
})

export default SplashScreen
