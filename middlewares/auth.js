const auth = (req, res, next) => {
    const token = 'xyz';
    const isAuthnticated = token==='xyz';
    if(!isAuthnticated) res.status(401).send('Unauthorized');
    next();
}

module.exports = { auth };