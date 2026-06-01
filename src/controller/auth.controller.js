import User from '../model/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const {name, email, password, role}= req.body;

    try {
        const existing = await User.findOne({email});
        if (existing) return res.status(400).json({message: 'Email already in use'});

        const hashed = await bcrypt.hash(password,10);
        const user = await User.create({name, email, password: hashed, role});

        const token = jwt.sign(
            {id:user._id, role: user.role},
            process.env.JWT_SECRET,{expiresIn: '7d'}
        );
        return res.status(201).json({ token, user:{id: user._id, name: user.name, role: user.role}})
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
    
}
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role,
            },
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
