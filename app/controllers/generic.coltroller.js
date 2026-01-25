
const healthCheck = (req, res) => {
    return res.json({success: 1});
}


module.exports = {
    healthCheck: healthCheck
}