export const getUserQuery = `
SELECT u.email, u.username, u.user_id, up.is_celsius 
FROM users u
LEFT JOIN user_preferences up ON u.user_id = up.user_id
WHERE email = $1
`;

export const updateUserPreferencesQueryWithLocation = `
UPDATE user_preferences 
SET is_celsius = $1, default_location_id = $2, updated_at = NOW()
WHERE user_id = $3
RETURNING *
`;

export const updateUserPreferencesQuery = `
UPDATE user_preferences 
SET is_celsius = $1, updated_at = NOW()
WHERE user_id = $2
RETURNING *
`;