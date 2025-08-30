import moongose from 'mongoose';

const userSchema = new moongose.Schema({
    email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "user", enum: ["user", "moderator", "admin"] },
  skills: [String],
  createdAt: { type: Date, default: Date.now },
});


export default moongose.model('User', userSchema);