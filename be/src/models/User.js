import mongoose from "mongoose";
const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };
const ShapeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: ["circle", "square", "rectangle"],
      required: true,
    },
    params: {
      type: Object,
      required: true,
    },
  },
  { _id: false }
 
);

const UserSchema = new mongoose.Schema(
  {
     email:{
        type:String,
        required:[true,"Email is required"],
        validate:{
            validator:validateEmail,
            message:props=>`${props.value} is not a valid email!`
        }

    },
    layout: { type: [ShapeSchema], default: [] },
  },
  { timestamps: true }

);


const User = mongoose.model("User", UserSchema);
export default User;
