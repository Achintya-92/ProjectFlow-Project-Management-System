import Team from "../model/Team.js";
import Workspace from "../model/Workspace.js";

// ======================================
// Create Team
// ======================================
export const createTeam = async (req, res) => {
  try {
    const {
      name,
      description,
      workspace,
      leader,
      projectId,
      members,
    } = req.body;

    const team = await Team.create({
      name,
      description,
      workspace,
      leader,
      projects:projectId,
      members,
    });

    // Add team to workspace
    await Workspace.findByIdAndUpdate(workspace, {
      $push: { teams: team._id },
    });

    res.status(201).json({
      success: true,
      message: "Team created successfully",
      team,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// Get All Teams
// ======================================
export const getTeams = async (req, res) => {
  try {
    const teams = await Team.find()
      .populate("leader", "name email")
      .populate("members", "name email")
      .populate("workspace", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: teams.length,
      teams,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getProjectTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      projects:req.params.id
    })
      .populate("leader", "name email")
      .populate("workspace", "name")
      .populate("projects", "name status")
      .populate("members", "name email role avatar")
      .sort({ createdAt: -1 });


    res.status(200).json({
      success: true,
      count: teams.length,
      teams,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// Get Team By Id
// ======================================
export const getTeamById = async (req, res) => {
  console.log(req.params.id);
  try {
    const team = await Team.findById(req.params.id)
      .populate("leader", "name email")
      .populate("workspace", "name")
      .populate("projects", "name status")
      .populate("members", "name email role avatar");

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    res.status(200).json({
      success: true,
      team,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getMyTeams = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT middleware

    const teams = await Team.find({
      members: userId,
    })
      .populate("leader", "name email")
      .populate("projects", "name status")
      .populate("members", "name email");

    res.status(200).json({
      success: true,
      count: teams.length,
      teams,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// Update Team
// ======================================
export const updateTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Team updated successfully",
      team,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// Delete Team
// ======================================
export const deleteTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    // Remove team from workspace
    await Workspace.findByIdAndUpdate(team.workspace, {
      $pull: { teams: team._id },
    });

    await Team.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Team deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};