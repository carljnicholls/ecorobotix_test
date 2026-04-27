export const getUserData = async (email: string, token: string) => {
    const userResponse = await fetch(
        `http://localhost:8080/api/v1/user?email=${encodeURIComponent(email)}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'h-Custom': 'custom-header-value',
                token: token,
            },
        }
    )
    const userData = await userResponse.json()
    console.log('User data:', userData)
        
    if(!userData.success){
        throw new Error('Failed to fetch user details')
    }
    return userData.data

}

export const updateUserPreferences = async (userId: string, isCelsius: boolean, token: string) => {
    const response = await fetch('http://localhost:8080/api/v1/user', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'token': token,
            'h-Custom': 'custom-header-value',
        },
        body: JSON.stringify({
            user_id: userId,
            is_celsius: isCelsius
        }),
    })

    if (!response.ok) {
        throw new Error(`Failed to save settings: ${response.statusText}`)
    }
}