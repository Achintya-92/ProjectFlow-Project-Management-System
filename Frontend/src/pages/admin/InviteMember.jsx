import { useState } from "react";
import { UserPlus, Mail, Send } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import TextLoader from "../../component/common/TextLoader";
import { API_URL } from "../../config/api";
function InviteMember() {
    const [message,setMessage]=useState("");
    const [Loading,setLoading] = useState(false);
    const  [searchParams]=useSearchParams();
    const workspaceId=searchParams.get("workspace");
    const token=localStorage.getItem("token");
    const navigate=useNavigate();
    
    const roles=["manager","member","admin"];


    const [formData,setFormData]=useState({
       name:"",
       email:"",
       inviteCode:"",
       role:"",
       workspace:workspaceId
    })

    
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };


  const handleSubmit =async (e) => {
    e.preventDefault();
            setLoading(true);
            setMessage("wait");
    console.log(formData);
    try{
    const res = await fetch(`${API_URL}/auth/invitemember`,{
        method:'POST',
        headers:{
            Authorization:`Bearer ${token}`,
            "Content-Type":"Application/json",
        },
        body:JSON.stringify(formData),
    });
      const data = res.json();
            console.log(data);
                 if (res.ok) {
                    setLoading(false);
                    setMessage("✅Member Invited successfully!");
                    navigate(-1);
                 } else {
                   setMessage(`❌ ${data.message}`);
                 }
               } catch (err) {
                     if(!navigator.onLine){
        setMessage("🌐 Please connect to the internet.");
      }
                 console.log(err);
                  setLoading(false);
                   setMessage(err.message);

               }
            }
        

  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-3xl mx-auto px-6">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="flex items-center gap-4 mb-8">

            <div className="h-14 w-14 rounded-xl bg-indigo-100 flex items-center justify-center">
              <UserPlus
                size={28}
                className="text-indigo-600"
              />
            </div>

            <div>

              <h1 className="text-3xl font-bold">
                Invite Team Member
              </h1>

              <p className="text-slate-500 mt-1">
                Send an invitation to collaborate on your projects.
              </p>

            </div>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div>
              <label className="font-semibold">
                Name
              </label>

              <div className="relative mt-2">

                <Mail
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="krishna"
                  className="w-full border rounded-xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

              <label className="font-semibold">
                Email Address
              </label>

              <div className="relative mt-2">

                <Mail
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="krishna@example.com"
                  className="w-full border rounded-xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold">
                  Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="">
                    Select Role
                  </option>

                  {roles.map((role) => (
                    <option
                      key={role}
                      value={role}
                    >
                      {role}
                    </option>
                  ))}

                </select>

              </div>

            </div>

            <div>

              <label className="font-semibold">
               Invite Code
              </label>
             <input
                  type="text"
                  name="inviteCode"
                  required
                  value={formData.inviteCode}
                  onChange={handleChange}
                  placeholder="workspace invitecode"
                  className="w-full border rounded-xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
            </div>
      <br />
           {Loading?<TextLoader text={message}/>:message}
          <br />
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl flex items-center justify-center gap-3 transition"
            >
            <Send size={20} />
              Send Invitation
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default InviteMember;