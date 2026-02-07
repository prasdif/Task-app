const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // Debug logging
    console.log('Incoming Request:', req.method, req.originalUrl);
    console.log('Headers:', req.headers);

    const token = req.header('Authorization')?.split(' ')[1];

    if (!token) {
        console.log('Token missing in header');
        return res.status(401).json({ message: 'No token provided, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Contains id and role
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = verifyToken;
