export const createLocationQuery = `
INSERT INTO locations (name, latitude, longitude)
VALUES ($1, $2, $3)
RETURNING location_id, name, latitude, longitude, created_at, updated_at
`;

export const createUserLocationQuery = `
INSERT INTO user_locations (user_id, location_id, is_favorite, is_default)
VALUES ($1, $2, $3, $4)
RETURNING user_id, location_id, added_at, is_favorite, is_default
`;

export const getUserLocationsQuery = `
SELECT l.location_id, l.name, l.latitude, l.longitude, l.country, 
       ul.is_favorite, ul.is_default, ul.added_at
FROM locations l
JOIN user_locations ul ON l.location_id = ul.location_id
WHERE ul.user_id = $1
ORDER BY ul.added_at DESC
`;

export const getLocationByIdQuery = `
SELECT location_id, name, latitude, longitude, country, created_at, updated_at
FROM locations
WHERE location_id = $1
`;

export const deleteUserLocationQuery = `
DELETE FROM user_locations
WHERE location_id = $1
RETURNING user_id, location_id
`;

export const deleteLocationQuery = `
DELETE FROM locations
WHERE location_id = $1
RETURNING location_id
`;

export const removeDefaultFlagQuery = `
UPDATE user_locations
SET is_default = false
WHERE user_id = $1
RETURNING user_id, location_id, is_default
`;

export const setDefaultLocationQuery = `
UPDATE user_locations
SET is_default = true
WHERE user_id = $1 AND location_id = $2
RETURNING user_id, location_id, is_default
`;
