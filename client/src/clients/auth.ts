export const authorizeUser = async (email: string, password: string) => {
    const response = await fetch('http://localhost:8080/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'h-Custom': 'custom-header-value' },
        body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
        throw new Error(`Login failed: ${response.statusText}`)
    }

    return await response.json()
}