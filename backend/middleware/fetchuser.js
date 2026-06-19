const jwt = require('jsonwebtoken');

const jwt_sec = process.env.JWT_SEC;

const fetchuser = async (req, res, next) => {
    // GET THE TOKEN
    const token = req.header("auth-token");
    
    // CHECK IF THE TOKEN EXISTS
    if (!token) {
        return res.status(401).json({ 
            success: false,
            error: "Please authenticate using a valid token"
        });
    }
    
    try {
        // GET ID FROM THE TOKEN AND ADD TO REQ
        const data = jwt.verify(token, jwt_sec);
        req.user = data.user;
        next();
    } catch (error) {
        // HANDLE ERROR (e.g., token is expired or manipulated)
        return res.status(401).json({ 
            success: false, 
            error: "Please authenticate using a valid token" 
        });
    }
}

module.exports = { fetchuser };