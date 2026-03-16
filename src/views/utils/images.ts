/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { ImageSourcePropType } from "react-native";

export interface ImagesSource {
    [key: string]: ImageSourcePropType;
    Default: ImageSourcePropType;
}

export const images: ImagesSource ={
    WelcomeBackground: require('../assets/images/welcome.png'),
    ReactLogo: require('../assets/images/react-logo.png'),
    ReactBlueLogo: require('../assets/images/react-blue.png')
};