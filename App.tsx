import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./Screens/HomeScreen";
import DetailsScreen from "./Screens/DetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerStyle: { backgroundColor: "#111" }, headerTintColor: "white" }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Buscar Películas" }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Detalles" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
