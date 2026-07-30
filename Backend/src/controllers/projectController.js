import Project from "../model/Project.js";
import User from "../model/User.js";
import Workspace from "../model/Workspace.js";

// =====================================
// Create Project
// =====================================
export const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      workspaceId,
      manager,
      status,
      priority,
      startDate,
      endDate,
      technologies,
    } = req.body;

    const project = await Project.create({
      name,
      description,
      workspace:workspaceId,
      owner: req.user.id, // Logged in user
      manager,
      status,
      priority,
      startDate,
      endDate,
      technologies: technologies
    ? technologies.split(",").map(t => t.trim())
    : [],
    });

    // Add project into workspace
    await Workspace.findByIdAndUpdate(workspaceId, {
      $push: {
        projects: project._id,
      },
    });

await User.findByIdAndUpdate(manager, {
  $set: {
    role: "manager",
  },
});
    
  res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================
// Get All Projects
// =====================================
export const getProjects = async (req, res) => {
  try {
    // console.log("projects:" ,req);
    const projects = await Project.find()
      .populate("owner", "name email")
      .populate("workspace", "name")
      .sort({ createdAt: -1 });
console.log("pro:",projects);
    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getProjectsByUserId= async (req,res)=>{
  console.log(req.user._id);
  try {
    // console.log("projects:" ,req);
    const projects = await Project.find({owner:req.user._id})
      .populate("owner", "name email")
      .populate("workspace", "name")
      .sort({ createdAt: -1 });
console.log("pro:",projects);
    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}
// =====================================
// Get Project By Id
// =====================================
export const getProjectById = async (req, res) => {
  try {
    const projects = await Project.findById(req.params.id)
      .populate("owner", "name email")
      .populate("workspace", "name")
      .populate("manager");
      
    if (!projects) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      projects,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getProjectByInviteCode = async (req, res) => {
  console.log(req.params.id);
  try {
    const project = await Project.find({inviteCode:req.params.id})
      .populate("owner", "name email")
      .populate("workspace", "name");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      project,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


// =====================================
// Update Project
// =====================================
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("owner", "name email")
      .populate("workspace", "name");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================
// Delete Project
// =====================================
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Remove project from workspace
    await Workspace.findByIdAndUpdate(project.workspace, {
      $pull: {
        projects: project._id,
      },
    });

    await Project.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};