import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// reg user
export const register = async(req, res) => {

  try {
    const {name, email, password} = req.body;
    const existingUser = await User.findByEmail(email);
    if(existingUser) {
      return res.status(400).json({error: 'User already exists with this email'});
    }
    
    // create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({name, email, hashedPassword});
    const token = jwt.sign(
      { userId: user.id }, process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN });

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: user.id, name: user.name, email: user.email },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({error: 'Internal server error'});
    
  }
};

// login user
export const login = async(req, res) => {
  try {

    const {email, password} = req.body;
    const user = await User.findByEmail(email);
    if(!user) {
      return res.status(400).json({ error: 'Invalid email or password'});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid) {
      return res.status(400).json({ error: 'Invalid email or password'});
    }

    const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({error: 'Internal server error'});
  }
}


