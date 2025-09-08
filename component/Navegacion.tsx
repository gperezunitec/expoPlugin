import React from 'react';
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NavigationContainer} from "@react-navigation/native";
import Camara from "../pages/Camara";

function Navegacion() {

    const tab=createBottomTabNavigator();
    return (
        <NavigationContainer>
            <tab.Navigator>
                <tab.Screen name={"Camara"} component={Camara}></tab.Screen>
            </tab.Navigator>
        </NavigationContainer>
    );
}

export default Navegacion;