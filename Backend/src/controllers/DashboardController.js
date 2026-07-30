import Project from "../model/Project.js";
import Task from "../model/Task.js";

export const getDashboard = async (req, res) => {
  try {
    // Counts
    const totalProjects = await Project.countDocuments();
    const totalTasks = await Task.countDocuments();

    const completedTasks = await Task.countDocuments({
      status: "Completed",
    });

    const pendingTasks = await Task.countDocuments({
      status: { $ne: "Completed" },
    });

    // Recent Projects
    const recentProjects = await Project.find()
      .populate("members", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    // Recent Tasks
    const recentTasks = await Task.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        projects: totalProjects,
        tasks: totalTasks,
        completed: completedTasks,
        pending: pendingTasks,
      },
      recentProjects,
      recentTasks,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};