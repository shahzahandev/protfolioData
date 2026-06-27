const Client = require('../models/Client');
const validator = require('validator')

exports.clientController = async (req, res) => {
    try {
        const { name, email, comment } = req.body;

        if (!name || !email || !comment) {
            return res.json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address"
            });
        }

        const client = new Client({
            name: name,
            email: email,
            comment: comment
        })

        await client.save();

        return res.json({
            success: true,
            message: "Your Message sent successfully",
            data: client
        });

    } catch (error) {
        return res.json({
            success: false,
            message: error.message,
        });
    }
}

exports.getClient = async (req, res) => {

    try {
        const client = await Client.find();

        return res.json({
            success: true,
            message: 'All client',
            data: client
        });

    } catch (error) {
        return res.json({
            success: false,
            message: "Server error"
        });
    }
}