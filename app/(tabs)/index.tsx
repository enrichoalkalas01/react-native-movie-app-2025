import React from "react";

import { Text, View } from "react-native";

export default function Home() {
    return (
        <React.Fragment>
            <View className="flex-1 justify-center items-center">
                <Text className="text-5xl text-dark-200 font-semibold">
                    Welcome !
                </Text>
            </View>
        </React.Fragment>
    );
}
