import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    type:{
      type:String,
      required:true,
    },
    title: {
      type: String,
      required: true,
  },
    description:{
     type:String,
     required:true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
    },
   task:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"Task",
    },
    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"Workspace",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);