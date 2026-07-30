import Activity from "../model/Activity.js";


// =====================================
// Create Activity
// =====================================

export const createActivity = async (req, res) => {
  try {
    const {
      action,
      user,
      project,
      task,
      workspace,
    } = req.body;

    const activity = await Activity.create({
      action,
      user,
      project,
      task,
      workspace,
    });

    res.status(201).json({
      success: true,
      message: "Activity created successfully",
      activity,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// =====================================
// Get All Activities
// =====================================

export const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find()
      .populate("user", "name email")
      .populate("project", "title")
      .populate("task", "title")
      .populate("workspace", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// =====================================
// Get Activity By Id
// =====================================

export const getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate("user", "name email")
      .populate("project", "title")
      .populate("task", "title")
      .populate("workspace", "name");

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    res.status(200).json({
      success: true,
      activity,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// =====================================
// Update Activity
// =====================================

export const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("user", "name email")
      .populate("project", "title")
      .populate("task", "title")
      .populate("workspace", "name");

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Activity updated successfully",
      activity,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// =====================================
// Delete Activity
// =====================================

export const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Activity deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// =====================================
// Get Activities By Project
// =====================================

export const getActivitiesByProject = async (req, res) => {
  try {
    const activities = await Activity.find({
      project: req.params.projectId,
    })
      .populate("user", "name")
      .populate("task", "title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// =====================================
// Get Activities By Workspace
// =====================================

export const getActivitiesByWorkspace = async (req, res) => {
  try {
    const activities = await Activity.find({
      workspace: req.params.workspaceId,
    })
      .populate("user", "name")
      .populate("project", "title")
      .populate("task", "title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};