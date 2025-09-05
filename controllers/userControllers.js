const userModel = require('../model/userModel')
const bcrypt = require('bcrypt')

//create user  register
exports.registerController = async (req, res) => {
    try{
        const { username, email, password } = req.body;
        //validation
        if (!username || !email || !password) {
            return res.status(400).send({ message: "All fields are required",
            success: false
         });
        }
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(401).send({ message: "User already exists",
            success: false
         });
        }
        //hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        //password = hashedPassword;

        //save new user
        const user = new userModel({username,email,password:hashedPassword})
        await user.save()
        return res.status(201).send({
            success:true,
            message:'New user created',
            user
        })

    }
    catch (error) {
        console.error("Error in registerController:", error);
        res.status(500).send({ message: "error in register callback",
            success: false,
            error
         });
    }
};



//get all user
exports.getAllUsers = async(req,res) => {
    try{
        const users = await userModel.find();
        res.status(200).send({
            userCount : users.length,
            success: true,
            message: "All users fetched successfully",
            users
        });
    }catch(error){
        console.error("error is get all users:",error);
        res.status(500).send({message :" error in get all users callback",
            success: false,
            error
         });
    }
};



//login 
exports.loginController = async(req,res) => {
    try{
        const {email,password} = req.body;
        //validation 
        if(!email || !password){
            return res.status(400).send({ message: "All fields are required",
            success: false
         });
        }

        const user = await userModel.findOne({email})
        if(!user)
        {
            return res.status(200).send({
                success:false,
                message:"User not found"

            })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(200).send({
                success: false,
                message: "Invalid credentials"
            });
        }
        return res.status(200).send({
            success: true,
            message: "Login successful",
            user
        });

    }catch(error)
    {
        console.error("Error in loginController:", error);
        res.status(500).send({ message: "error in login callback",
            success: false,
            error
         });    
    }
};
