const roleMiddleware = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access Forbidden: Admins Only' });
    }
    next();
};

module.exports = roleMiddleware;
