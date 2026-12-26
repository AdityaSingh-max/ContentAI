import { prisma } from "../lib/db.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const generateToken = (userId,res)=>{
    const token = jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"})
    console.log(token)

    res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:"none",
        maxAge:7*24*60*60*1000
    })
}

export const createUser = async(req,res)=>{
    try {
        const {name,email,password} = req.body;
        if(!name.trim() || !email.trim() || !password){
            return res.status(400).json({message:"Please provide all required fields"});
        }

        if(password.length < 8){
            return res.status(400).json({message:"Password must be at least 8 characters long"});
        }

        const normalizedEmail = email.trim().toLowerCase()

        const exisitingUser = await prisma.user.findUnique({
            where:{
                email:normalizedEmail
            }
        })

        if(exisitingUser){
            return res.status(409).json({success:false, message:"Email already registered"})
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await prisma.user.create({
            data:{
                name,
                email:normalizedEmail,
                password:hashedPassword
            },
            select:{
                id:true,
                name:true,
                email:true,
                createdAt:true
            }
        })

        generateToken(user.id,res)

        return res.status(201).json({success:true, message:"Registration successful",user})
    } catch (error) {
        console.log(error)
        return res.status(500).json({success:false,message:"Failed to create user"})
    }
}

export const login = async(req,res)=>{
    try {
        const {email,password} = req.body

        if(!email.trim() || !password){
            return res.status(400).json({
                success:false,
                message:"Email and password are required"
            })
        }
        const user = await prisma.user.findUnique({
            where:{
                email:email.trim().toLowerCase()
            }
        })

        if(!user){
            return res.status(404).json({success:false,message:"Invalid email"})
        }

        const checkPassword = await bcrypt.compare(password,user.password)

        if(!checkPassword){
            return res.status(404).json({success:false,message:"Invalid password"})
        }

        generateToken(user.id,res);

        return res.status(200).json({success:true,
            message:"Login Successfully",
            user:{
                id:user.id,
                name:user.name,
                email:user.email,
                createdAt:user.createdAt
            }})

    } catch (error) {
        console.log(error)
        return res.status(500).json({success:false,message:"Failed to Login"})
    }
}

export const logout = async(req,res)=>{
    res.clearCookie("token",{
        httpOnly:true,
        secure:true,
        sameSite:"none",
    })
    return res.status(200).json({success:true, message:"Logout successfully"})
}


export const getCurrentUser = async(req,res)=>{
    try {
        const user = await prisma.user.findUnique({
            where:{
                id:req.userId
            },
            select:{
                name:true,
                email:true,
                id:true,
                createdAt:true
            }
        })

        if(!user){
            return res.status(404).json({success:"false",message:"User not Found"})
        }

        return res.status(200).json({success:true,user})
    } catch (error) {
        console.log('error', error)
        return res.status(500).json({success:false,message:"Failed to get current user"})
    }
}