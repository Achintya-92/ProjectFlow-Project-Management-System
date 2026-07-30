import mongoose from "mongoose";
import crypto from "crypto";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },
   owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    manager:{
   type: mongoose.Schema.Types.ObjectId,
   ref: "User",
   required:true,
    },
    inviteCode: {
      type: String,
      unique: true,
       default: () =>
      crypto.randomBytes(4).toString("hex").toUpperCase(),
    },
    status: {
      type: String,
      enum: ["Planning", "In Progress", "Completed"],
      default: "Planning",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },

   startDate: {
  type: Date,
  default: Date.now,
},

endDate:{
  type:Date,
  default:Date.now,
},
dueDate:{
  type:Date,
  default:"N/A",
}
,
 technologies: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Project", projectSchema);