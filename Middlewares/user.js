function user(req, res, next) {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(401).send('Name, email, and password are required.');
    }

    next();
}

module.exports = user;