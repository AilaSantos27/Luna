
import { Tabs } from 'expo-router';
import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from '@expo/vector-icons/AntDesign';


export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#db990b',
                headerStyle: {
                    backgroundColor: '#0b0c1f',
                },
                headerShadowVisible: false,
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: '#0b0c1f',
                },

            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Início',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'moon' : 'moon-outline'} color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="about"
                options={{
                    title: 'Sobre',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'settings' : 'settings-outline'} color={color} size={24} />
                    ),
                }}
            />

            <Tabs.Screen
                name="toDoList"
                options={{
                    title: 'Descobertas',
                    tabBarIcon: ({ color, focused }) => (
                        <AntDesign 
                        name={focused ? 'exclamation' : 'exclamation-circle'} color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="buscaCEP"
                options={{
                    title: 'CEP',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? 'location-outline' : 'location-sharp'} color={color} size={24} />
                    ),
                }}
            />

            <Tabs.Screen
                name="imagens"
                options={{
                    title: 'Espaco',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? 'planet-outline' : 'planet-sharp'} color={color} size={24} />
                    ),
                }}
            />
        </Tabs>
    );
}
