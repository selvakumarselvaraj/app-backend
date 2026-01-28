const _ = require("lodash");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true,
        default: Date.now
    },
    code: {
        unique: true,
        type: String,
        trim: true
    },
    name: {
        type: String,
        required: true,
        default: '',
        trim: true
    },
    email: {
        type: String,
        required: true,
        default: "",
        trim: true,
        unique: true,
        lowercase: true
    },
    role: {
        type: String,
        required: true,
        default: '',
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        default: ''
    },
    password: {
        type: String,
        required: true,
        trim: true,
        default: ''
    },
    otp: {
        type: String,
        trim: true
    },
    disabled: {
        type: Boolean,
        required: true,
        default: false
    },
    disabled_on: {
        type: Date,
        required: false
    },
    deleted: {
        type: Boolean,
        required: true,
        default: false
    },
    deleted_on: {
        type: Date,
        required: false
    },
    locked: {
        type: Boolean,
        required: true,
        default: false
    },
    locked_on: {
        type: Date,
        required: false
    }
})

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();

    const saltRounts = 11;
    this.password = await bcrypt.hash(this.password, saltRounts);
})

module.exports = mongoose.model("User", userSchema);
