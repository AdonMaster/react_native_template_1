import {withNativeWind} from "nativewind/metro"

import {getDefaultConfig} from "expo/metro-config"
import {GetCSSForPlatformOnChange} from "react-native-css-interop/metro"
import * as Buffer from "buffer"


const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {
    async getCSSForPlatform(platform: string, onChange: GetCSSForPlatformOnChange | undefined): Promise<string | Buffer> {
        return './app/global.css'
    },
    input: './app/global.css'
})
