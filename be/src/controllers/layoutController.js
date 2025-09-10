import UserModel from '../models/User.js';

function validateShape(shape) {
  if (!shape || typeof shape !== 'object') {
    return 'Invalid shape item';
  }
  const { id, type, params } = shape;
  if (!id || !type || !params) {
    return 'Shape must include id, type, and params';
  }
  if (!['circle', 'square', 'rectangle'].includes(type)) {
    return `Unsupported shape type: ${type}`;
  }
  if (type === 'circle') {
    const { radius } = params;
    if (!(Number(radius) > 0)) return 'Circle radius must be > 0';
  } else if (type === 'square') {
    const { side } = params;
    if (!(Number(side) > 0)) return 'Square side must be > 0';
  } else if (type === 'rectangle') {
    const { width, height } = params;
    if (!(Number(width) > 0 && Number(height) > 0)) {
      return 'Rectangle width/height must be > 0';
    }
  }
  return null;
}

const getLayout=async(req, res)=> {
  try {
    const user = await UserModel.findById(req.userId).lean();
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ shapes: user.layout || [] });
  } catch (error) {
    console.error('Get layout error:', error);
    return res.status(500).json({ message: 'Server error' },error.message);
  }
}

const saveLayout=async(req, res) =>{
  try {
    const { shapes } = req.body || {};
    if (!Array.isArray(shapes)) {
      return res.status(400).json({ message: 'shapes must be an array' });
    }

    for (const s of shapes) {
      const err = validateShape(s);
      if (err) return res.status(400).json({ message: err });
    }

    const user = await UserModel.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.layout = shapes;
    await user.save();

    return res.json({ message: 'Layout saved', shapes: user.layout });
  } catch (err) {
    console.error('Save layout error:', err);
    return res.status(500).json({ message: 'Server error',error:error.message });
  }
}
export default{
  getLayout, saveLayout
}
