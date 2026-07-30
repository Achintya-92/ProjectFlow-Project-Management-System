import Task from "../model/Task.js";
import Project from "../model/Project.js";

// ======================================
// Get Calendar Events
// ======================================
export const getCalendarEvents = async (req, res) => {
  try {
    // Fetch tasks
    const tasks = await Task.find()
      .populate("assignedTo", "name")
      .populate("project", "name");

    // Fetch projects
    const projects = await Project.find()
      .populate("manager", "name");

    const taskEvents = tasks.map((task) => ({
      id: task._id,
      title: `📝 ${task.title}`,
      date: task.dueDate,
      type: "task",
      status: task.status,
      priority: task.priority,
      project: task.project?.name,
      assignedTo: task.assignedTo?.name,
    }));

    const projectEvents = projects.map((project) => ({
      id: project._id,
      title: `📁 ${project.name}`,
      date: project.endDate,
      type: "project",
      status: project.status,
      manager: project.manager?.name,
    }));

    const events = [...taskEvents, ...projectEvents];

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};