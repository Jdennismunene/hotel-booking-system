import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router'

const Tabslayout = () => {
  return (
    <Tabs 
    screenOptions={({route}) => ({
        tabBarIcon: ({color, size}) => {
            let iconName = '';

            if(route.name === 'Home/index') iconName = 'home';
            else if(route.name === 'Calendar/index') iconName = 'calendar';
            else if(route.name === 'Favourite/index') iconName = 'heart';
            else if(route.name === 'Profile/index') iconName = 'person';

            return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: 'black',
        tabBarInactiveTintColor: 'white',
        headerShown: false
    })}
    >
        <Tabs.Screen name='Home/index' options={{title: 'Home'}} />
        <Tabs.Screen name='Calendar/index' options={{title: 'Calendar'}} />
        <Tabs.Screen name='Favourite/index' options={{title: 'Favourite'}} />
        <Tabs.Screen name='Profile/index' options={{title: 'Profile'}} />

    </Tabs>
  )
}

export default Tabslayout