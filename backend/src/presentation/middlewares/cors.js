// backend/src/presentation/middlewares/cors.js
function corsMiddleware(req, res, next) {
    // TODO: ตั้งค่า CORS headers
    // - Access-Control-Allow-Origin: * (หรือระบุ origin ที่อนุญาต)
    // - Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH
    // - Access-Control-Allow-Headers: Content-Type
    
    // Handle preflight request
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    next();
}

module.exports = corsMiddleware;