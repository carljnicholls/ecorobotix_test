export const getWindDirection = (degrees: number): string => {
    switch (true) {
        case degrees >= 337.5 || degrees < 22.5:
            return 'N'
        case degrees >= 22.5 && degrees < 67.5:
            return 'NE'
        case degrees >= 67.5 && degrees < 112.5:
            return 'E'
        case degrees >= 112.5 && degrees < 157.5:
            return 'SE'
        case degrees >= 157.5 && degrees < 202.5:
            return 'S'
        case degrees >= 202.5 && degrees < 247.5:
            return 'SW'
        case degrees >= 247.5 && degrees < 292.5:
            return 'W'
        case degrees >= 292.5 && degrees < 337.5:
            return 'NW'
        default:
            return ''
    }
}
/* 
 * https://www.nodc.noaa.gov/archive/arc0021/0002199/1.1/data/0-data/HTML/WMO-CODE/WMO4677.HTM
 */
const weatherCodes: Record<number, string> = {
    0: 'Cloud development not observed or not observable',
    1: 'Clouds generally dissolving or becoming less developed',
    2: 'State of sky on the whole unchanged',
    3: 'Clouds generally forming or developing',
    4: 'Visibility reduced by smoke',
    5: 'Haze',
    6: 'Widespread dust in suspension in the air, not raised by wind',
    7: 'Dust or sand raised by wind at or near the station',
    8: 'Well developed dust or sand whirls seen',
    9: 'Duststorm or sandstorm within sight',
    10: 'Mist',
    11: 'Patches of shallow fog or ice fog',
    12: 'More or less continuous shallow fog or ice fog',
    13: 'Lightning visible, no thunder heard',
    14: 'Precipitation within sight, not reaching ground',
    15: 'Precipitation within sight, reaching ground, but distant',
    16: 'Precipitation within sight, near to but not at station',
    17: 'Thunderstorm, but no precipitation',
    18: 'Squalls',
    19: 'Funnel cloud(s)',

    20: 'Drizzle or snow grains during preceding hour',
    21: 'Rain during preceding hour',
    22: 'Snow during preceding hour',
    23: 'Rain and snow or ice pellets during preceding hour',
    24: 'Freezing drizzle or freezing rain during preceding hour',
    25: 'Rain showers during preceding hour',
    26: 'Snow showers during preceding hour',
    27: 'Hail showers during preceding hour',
    28: 'Fog or ice fog during preceding hour',
    29: 'Thunderstorm during preceding hour',

    30: 'Slight or moderate duststorm or sandstorm, decreased',
    31: 'Slight or moderate duststorm or sandstorm, no appreciable change',
    32: 'Slight or moderate duststorm or sandstorm, increased',
    33: 'Severe duststorm or sandstorm, decreased',
    34: 'Severe duststorm or sandstorm, no appreciable change',
    35: 'Severe duststorm or sandstorm, increased',
    36: 'Slight or moderate blowing snow, low',
    37: 'Heavy drifting snow',
    38: 'Slight or moderate blowing snow, high',
    39: 'Heavy blowing snow',

    40: 'Fog or ice fog at a distance',
    41: 'Fog or ice fog in patches',
    42: 'Fog or ice fog, sky visible, thinner',
    43: 'Fog or ice fog, sky invisible, thinner',
    44: 'Fog or ice fog, sky visible, no appreciable change',
    45: 'Fog or ice fog, sky invisible, no appreciable change',
    46: 'Fog or ice fog, sky visible, thicker',
    47: 'Fog or ice fog, sky invisible, thicker',
    48: 'Fog depositing rime, sky visible',
    49: 'Fog depositing rime, sky invisible',

    50: 'Light intermittent drizzle',
    51: 'Light continuous drizzle',
    52: 'Moderate intermittent drizzle',
    53: 'Moderate continuous drizzle',
    54: 'Heavy intermittent drizzle',
    55: 'Heavy continuous drizzle',
    56: 'Light freezing drizzle',
    57: 'Moderate or heavy freezing drizzle',
    58: 'Light drizzle and rain',
    59: 'Moderate or heavy drizzle and rain',

    60: 'Light intermittent rain',
    61: 'Light continuous rain',
    62: 'Moderate intermittent rain',
    63: 'Moderate continuous rain',
    64: 'Heavy intermittent rain',
    65: 'Heavy continuous rain',
    66: 'Light freezing rain',
    67: 'Moderate or heavy freezing rain',
    68: 'Light rain or drizzle and snow',
    69: 'Moderate or heavy rain or drizzle and snow',

    70: 'Light intermittent snow',
    71: 'Light continuous snow',
    72: 'Moderate intermittent snow',
    73: 'Moderate continuous snow',
    74: 'Heavy intermittent snow',
    75: 'Heavy continuous snow',
    76: 'Diamond dust',
    77: 'Snow grains',
    78: 'Isolated star-like snow crystals',
    79: 'Ice pellets',

    80: 'Slight rain showers',
    81: 'Moderate or heavy rain showers',
    82: 'Violent rain showers',
    83: 'Slight rain and snow mixed showers',
    84: 'Moderate or heavy rain and snow mixed showers',
    85: 'Slight snow showers',
    86: 'Moderate or heavy snow showers',
    87: 'Slight showers of snow pellets or small hail',
    88: 'Moderate or heavy showers of snow pellets or small hail',
    89: 'Slight hail showers without thunder',
    90: 'Moderate or heavy hail showers without thunder',

    91: 'Slight rain with recent thunderstorm',
    92: 'Moderate or heavy rain with recent thunderstorm',
    93: 'Slight snow or mixed precipitation with recent thunderstorm',
    94: 'Moderate or heavy snow or mixed precipitation with recent thunderstorm',
    95: 'Slight or moderate thunderstorm with rain or snow, no hail',
    96: 'Slight or moderate thunderstorm with hail',
    97: 'Heavy thunderstorm with rain or snow, no hail',
    98: 'Thunderstorm with duststorm or sandstorm',
    99: 'Heavy thunderstorm with hail',
}
export const getWeatherCode = (code: number): string => {
    return weatherCodes[code] || 'Unknown'
}
