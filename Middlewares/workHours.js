function workHours(req, res, next) {
    const now = new Date();
    const hours = now.getHours();
    if (hours >= 10 && hours < 18) {
        next();
    } else {
        res.status(403).send('Access denied. This route is only available during work hours.');
    }
}

module.exports = workHours;