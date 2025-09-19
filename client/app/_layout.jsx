import { Stack } from "expo-router";


const RootLayout = () => {
  return ( 
  <Stack 
    screenOptions={{headerShown: false}}
  >
    <Stack.Screen name="Welcome/index" options={{headerShown: false}} />
    <Stack.Screen name="SignIn/index" options={{headerTitle: '', headerShown: true}}/>
    <Stack.Screen name="SignUp/index" options={{headerTitle: '', headerShown: true}}/>
    <Stack.Screen name="ForgotPwd/index" options={{headerTitle: '', headerShown: true}}/>
    <Stack.Screen name="ResetPwd/index" options={{headerTitle: '', headerShown: true, headerTintColor: 'rgba(0,0,0,0.5)'}}/>
    <Stack.Screen name="ChangedPwd/index" options={{headerTitle: '', headerShown: true}}/>
    <Stack.Screen name="Verification/index" options={{headerTitle: '', headerShown: true}}/>
    <Stack.Screen name="Congrats/index" options={{headerTitle: '', headerShown: false}}/>
    <Stack.Screen name="Details/index" options={{headerTitle: 'Detail', headerShown: false}}/>

    {/*---Bottom navigation---*/}
    <Stack.Screen name="Home/index" options={{headerShown: false}} />
    <Stack.Screen name="Calendar/index" options={{headerShown: false}} />
    <Stack.Screen name="Favourite/index" options={{headerShown: false}} />
    <Stack.Screen name="Profile/index" options={{headerShown: false}} />
  </Stack>
  )
}

export default RootLayout
