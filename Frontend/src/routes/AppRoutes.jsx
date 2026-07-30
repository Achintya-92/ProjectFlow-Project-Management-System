import { Routes, Route } from "react-router-dom";

// Layout
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../Layouts/AdminLayout";
// Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/Login";
import Register from "../pages/Register";

//protected
import ProtectedRoute from "./ProtectedRoutes";
import { useUsers } from "../user/userContext";
//Admin
import AdminRoute from "./AdminRoute";
import WorkspaceList from "../pages/workspace/WorkspaceList";
import CreateWorkspace from "../pages/workspace/CreateWorkspace";
import EditWorkspace from "../pages/workspace/EditWorkspace";
import Dashboard from "../pages/admin/Dashboard";
import ChoosePlan from "../pages/choosePlan";
import Payment from "../pages/Payment";
// Projects
import Projects from "../pages/admin/Projects";
import CreateProject from "../pages/admin/CreateProject";
import EditProject from "../pages/admin/EditProject";
import ProjectDetails from "../pages/admin/ProjectDetails";

// Tasks
import Tasks from "../pages/admin/Tasks";
import CreateTask from "../pages/admin/CreateTask";
import EditTask from "../pages/admin/EditTask";
import TaskDetails from "../pages/admin/TaskDetails";

// Teams
import Teams from "../pages/admin/Teams";
import AddTeam from "../pages/admin/AddTeam";
import EditTeam from "../pages/admin/EditTeam";
import TeamDetails from "../pages/admin/TeamDetails";
import InviteMember from "../pages/admin/InviteMember";

// Other
import Calendar from "../pages/admin/Calendar";
import Activity from "../pages/admin/Activity";
import WorkspaceDashboard from "../pages/workspace/WorkspaceDashboard";
import OwnerRoute from "./OwnerRoutes";
import MyTeams from "../user/MyTeams";
import LayoutSelector from "../Layouts/LayoutSelector";

function AppRoutes() {
  const {ishide}=useUsers();
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/payment" element={<Payment />} />

      <Route path="/chooseplan" element={<ChoosePlan />} />

      <Route element={<ProtectedRoute />}>
       <Route element={<LayoutSelector/>}>
        <Route path="/user/teams/my-teams" element={<MyTeams/>}/>
        <Route path="/admin/projects" element={<Projects />} />
        <Route path="/admin/projects/:id" element={<ProjectDetails />} />
        <Route path="/admin/workspaceList" element={<WorkspaceList />} />
        <Route path="/admin/project/:projectId/tasks" element={<Tasks />} />
        <Route path="/admin/teams" element={<Teams />} />
        <Route path="/admin/tasks/:id" element={<TaskDetails />} />
        <Route path="/admin/teams/:id" element={<TeamDetails />} />


        <Route element={<OwnerRoute />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/workspace/create" element={<CreateWorkspace />} />
          <Route path="/admin/projects/create" element={<CreateProject />} />
          <Route path="/admin/projects/edit/:id" element={<EditProject />} />
          <Route path="/admin/workspaces/edit/:id" element={<EditWorkspace />}/>
          <Route path="/admin/member/invite" element={<InviteMember />} />
        </Route>

          <Route
            path="/admin/workspaces/:id"
            element={<WorkspaceDashboard />}
          />
          <Route
            path="/admin/project/:projectId/:id"
            element={<CreateTask />}
          />
          <Route path="/admin/project/task/edit/:taskId" element={<EditTask />} />
          <Route path="/admin/project/team/create" element={<AddTeam />} />
          <Route path="/admin/teams/edit/:id" element={<EditTeam />} />
          <Route path="/admin/calendar" element={<Calendar />} />
        </Route>
      </Route>
      {/* User Protected Routes */}
      {/* 404 */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}

export default AppRoutes;
