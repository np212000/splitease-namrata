const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name : {type : String, required : [true, "Name is required"], trime : true},
    email : {type : String, requiired : [true, "Email is Reuqired"], unique : true, 
      lowercase : true, trim : true},
    password : {type : String, required : [true, "Password is Required"], minlength : 6,
      select : false
    },
  },

  {timestamps : true}
);

// Hash passworrd before saving a new useror an updated password.
userSchema.pre("save", async function ()
{
  if(!this.isModified("password"))
  {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare entered password with the stored hash.
userSchema.methods.comparePassword = async function (enteredPassword)
{
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

module.exports = User;