import Workspace from "../model/Workspace.js";
import crypto from "crypto";


// ===================================
// Create Workspace
// ===================================

export const createWorkspace = async (req, res) => {
  try {
    const { name, description, visibility } = req.body;

    const workspace = await Workspace.create({
      name,
      description,
      visibility,
      owner: req.user.id,
      members: [req.user.id],
      inviteCode: crypto.randomBytes(4).toString("hex").toUpperCase(),
    });

    res.status(201).json({
      success: true,
      message: "Workspace created successfully.",
      workspace,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Get All Workspaces
// ===================================

export const getWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find()
      .populate("owner", "name email")
      .populate("members", "name email")
      .populate("teams", "name")
      .populate("projects", "title");

    res.status(200).json({
      success: true,
      count: workspaces.length,
      workspaces,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Get Workspace By Id
// ===================================

export const getWorkspaceById = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id)
      .populate("owner", "name email")
      .populate("members")
      .populate("teams")
      .populate("projects");
  
    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Workspace not found",
      });
    }

    res.status(200).json({
      success: true,
      workspace,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Update Workspace
// ===================================

export const updateWorkspace = async (req, res) => {
  try {
    const workspace = await Workspace.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Workspace not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Workspace updated successfully",
      workspace,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Delete Workspace
// ===================================

export const deleteWorkspace = async (req, res) => {
  try {
    const workspace = await Workspace.findByIdAndDelete(req.params.id);

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Workspace not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Workspace deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Join Workspace
// ===================================

export const joinWorkspace = async (req, res) => {
  try {
    const { inviteCode } = req.body;

    const workspace = await Workspace.findOne({ inviteCode });

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Invalid invite code",
      });
    }

    if (!workspace.members.includes(req.user.id)) {
      workspace.members.push(req.user.id);
      await workspace.save();
    }

    res.status(200).json({
      success: true,
      message: "Joined workspace successfully",
      workspace,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Leave Workspace
// ===================================

export const leaveWorkspace = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id);

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Workspace not found",
      });
    }

    workspace.members = workspace.members.filter(
      (member) => member.toString() !== req.user.id
    );

    await workspace.save();

    res.status(200).json({
      success: true,
      message: "Left workspace successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===================================
// Regenerate Invite Code
// ===================================

export const regenerateInviteCode = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id);

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Workspace not found",
      });
    }

    workspace.inviteCode = crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase();

    await workspace.save();

    res.status(200).json({
      success: true,
      inviteCode: workspace.inviteCode,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};