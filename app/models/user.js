const _ = require("lodash");
const mongoose = require("mongoose");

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
    hashed_password: {
        type: String,
        required: true,
        trim: true,
        default: ''
    },
    salt: {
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

return userSchema;
