import mongoose from "mongoose";

const coffeSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    sugarLevel:{
        type:String,
        enum:["No Sugar", "Less Sugar", "Medium", "Extra Sweet"],
        default:"Medium"
    },
    imageUrl:{
        type:String,
    },
    available: {
    type: Boolean,
    default: true,      // available or not
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Coffee",coffeSchema);