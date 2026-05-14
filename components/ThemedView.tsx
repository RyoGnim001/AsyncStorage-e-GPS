import { PropsWithChildren } from "react";
import {
    View,
    type ViewProps,
    useColorScheme,
} from "react-native";

export function ThemedView({
    children,
    style,
    ...rest
}: PropsWithChildren<ViewProps>) {

    const theme = useColorScheme();

    return (
        <View
            style={[
                {
                    backgroundColor:"#fff"
                },   
                style,
            ]}
            {...rest}
        >
            {children}
        </View>
    );
}