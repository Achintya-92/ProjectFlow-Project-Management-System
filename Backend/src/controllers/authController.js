import User from "../model/User.js";
import Workspace from "../model/Workspace.js";
import generateToken from "../utils/generateToken.js";

export const InviteMember = async (req, res) => {
  
  try {
    const {name,email,inviteCode,role,workspace} = req.body;
  console.log(name,email,inviteCode,role,workspace);
    if (!name || !email || !inviteCode  || !workspace) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const userExists = await User.findOne({email});
    
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      inviteCode,
      role,
      workspace
    });
    
   await Workspace.findByIdAndUpdate(workspace,
   {$set:{
     members:user._id
    }}
  );
    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
   console.log(error);

res.status(500).json({
  success: false,
  message: error.message,
  stack: error.stack,
});
  }
};




export const registerUser = async (req, res) => {
  try {
    const {name, email, password} = req.body;
  console.log(req.body);
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

  const userExists = await User.findOne({ email });
  

    const user = await User.findOneAndUpdate(email,{
      name,
      password,
    });

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        workspace:user.workspace,
      },
    });

  } catch (error) {
   console.log(error);

res.status(500).json({
  success: false,
  message: error.message,
  stack: error.stack,
});
  }
};


export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password required",
      });
    }

    const user = await User.findOne({ email });
console.log(user.inviteCode);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const isMatch = await user.comparePsw(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        inviteCode:user.inviteCode,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

export const getProfile = async (req, res) => {
    
};