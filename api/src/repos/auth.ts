export const authorizeUserQuery = 'SELECT count(user_id) FROM users WHERE email = $1 AND password = $2'
