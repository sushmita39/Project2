let usersSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  password: { type: String, required: true },
});
const userss = mongoose.model("users", usersSchema);
module.exports = userssmodel;
