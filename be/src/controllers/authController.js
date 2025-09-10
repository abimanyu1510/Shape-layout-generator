import UserModel from '../models/User.js';
import Auth from '../middleware/auth.js'; 
// import jwt from 'jsonwebtoken';

const login=async(req, res)=> {
  try {
   
    let user = await UserModel.findOne({ email: req.body.email});
    if (!user) {
      user = await UserModel.create({ email:req.body.email, layout: [] });
    }

    // const token = jwt.sign(
    //   { sub: user._id.toString(), email: user.email },
    //   process.env.JWT_SECRET,
    //   { expiresIn: '7d' }
    // );
    
    const token = await Auth.createToken({ sub: user._id.toString(), email: user.email });

    return res.status(200).json({ token, user: { email: user.email } });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'internal Server error' ,error:error.message});
  }
}
export default { login };
