const User = require("../models/user");

function createUser (req, res, next) {
    const { code, name, email, password, role, phone } = req.body;

    if (!code) {
        return res.status(400).json({ message: "Code is required." });
    }

    if (!name) {
        return res.status(400).json({ message: "Name is required." });
    }

    User.findOne({ email })
    .then((exist) => {
        if(exist) {
            return res.status(409).json({ message: "User exist already." });
        }
    })

    return User.create({
        code,
        name,
        email,
        password,
        role,
        phone
    }).then((user) => {
        return res.status(201).json({
        message: "User created successfully.",
        data: { id: user._id }
    });
    })
}

module.exports = {
    createUser: createUser
}