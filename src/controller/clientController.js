const validator = require('express-validator')
const Client = require('../models/Client');


exports.clientController = async (req, res) => {
    try {
        const { name, email, comment } = req.body;

        if (!name || !email || !comment) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const client = new Client({
            name: name,
            email: email,
            comment: comment
        })

        await client.save();

         return res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: client
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
}

exports.getClient = async(req, res) => {

    try {
    const client = await Client.find();
 
     return res.status(200).json({
      success: true,
      message: 'All client',
      data: client
    });

    } catch (error) {
           return res.status(500).json({
      success: false,
      message: "Server error"
    });
    }

}