export const addLocation = async (userId: string, locationName: string, latitude: number, longitude: number, token: string) => {
    const response = await fetch('http://localhost:8080/api/v1/location', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'token': token,
            'h-Custom': 'custom-header-value',
        },
        body: JSON.stringify({
            user_id: userId,
            location_name: locationName,
            latitude: latitude,
            longitude: longitude,
        }),
    })

    if (!response.ok) {
        throw new Error(`Failed to add location: ${response.statusText}`)
    }

    const data = await response.json()
    console.log('Location created:', data)
}

export const deleteLocation = async(user_id: string, locationId: string, token: string) => {
    const response = await fetch(
        `http://localhost:8080/api/v1/location/${locationId}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Length': '0',
                'token': token,
                'h-Custom': 'custom-header-value',
            },
            body: JSON.stringify({
                user_id: user_id,
            }),
        }
    )

    if (!response.ok) {
        throw new Error(`Failed to delete location: ${response.statusText}`)
    }
}

export const fetchUserLocations = async (userId: string, token: string) => {
    const response = await fetch(
        `http://localhost:8080/api/v1/locations?user_id=${userId}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'token': token,
                'h-Custom': 'custom-header-value',
            },
        }
    )

    if (!response.ok) {
        throw new Error(`Failed to fetch locations: ${response.statusText}`)
    }

    return await response.json()
}


export const fetchWeatherForLocation = async (locationId: string, token: string) => {
    const response = await fetch(`http://localhost:8080/api/v1/weather?location_id=${locationId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'token': token,
            'h-Custom': 'custom-header-value',
        },
    })

    if (!response.ok) {
        throw new Error(`Failed to fetch weather: ${response.statusText}`)
    }
    console.log('Response:', response);
    return await response.json();
}

export const setDefaultLocation = async (userId: string, locationId: string, token: string) => {
    const response = await fetch(`http://localhost:8080/api/v1/user-location/${locationId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'token': token,
            'h-Custom': 'custom-header-value',
        },
        body: JSON.stringify({
            user_id: userId,
        }),
    })

    if (!response.ok) {
        throw new Error(`Failed to update default location: ${response.statusText}`)
    } 
}