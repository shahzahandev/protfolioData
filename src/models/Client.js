const mongoose = require('mongoose');
const { Schema } = mongoose;

const clientSchem = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required.'],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"]

    },
    email: {
        type: String,
        required: [true, 'Email is required.'],
        trim: true,
        lowercase: true,
        unique: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
    },
    comment: {
        type: String,
        required: [true, "Comment is required"],
        trim: true,
        minlength: [5, "Comment must be at least 5 characters"]
    }
}, { timestamps: true });


module.exports = mongoose.model('Client', clientSchem);