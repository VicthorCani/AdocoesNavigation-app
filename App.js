import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";

import PetListScreen from "./screens/PetListScreen";
import PetDetailScreen from "./screens/PetDetailScreen";
import FormScreen from "./screens/FormScreen";
import AboutScreen from "./screens/AboutScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function AdoptionStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Lista de Pets" component={PetListScreen} />
      <Stack.Screen name="Detalhes do Pet" component={PetDetailScreen} />
    </Stack.Navigator>
  );
}

// Aba Cadastrar com 2 telas
function CadastroStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Formulário" component={FormScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Adoção") {
              iconName = "paw";
            } else if (route.name === "Cadastrar") {
              iconName = "create";
            } else if (route.name === "Sobre") {
              iconName = "information-circle";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="Adoção" component={AdoptionStack} />
        <Tab.Screen name="Cadastrar" component={CadastroStack} />
        <Tab.Screen name="Sobre" component={AboutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
