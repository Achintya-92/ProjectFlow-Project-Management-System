function Workspace() {
  return ( 
<section className="min-h-screen bg-slate-100 p-8">



    {/* Header */}

    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

      <div>

        <h1 className="text-4xl font-bold">
          Workspaces
        </h1>

        <p className="text-slate-500 mt-2">
          Manage all your workspaces from one place.
        </p>

      </div>

      <Link
        to="/admin/workspace/create"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 w-fit"
      >
        <Plus size={20} />
        Create Workspace
      </Link>

    </div>

    {/* Search */}

    <div className="bg-white rounded-2xl shadow p-5 mt-8">

      <div className="relative">

        <Search
          size={20}
          className="absolute left-4 top-3.5 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search workspace..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

      </div>

    </div>

    {/* Loading */}

    {loading && (

      <div className="text-center mt-10 text-lg font-semibold">

        Loading Workspaces...

      </div>

    )}

    {/* Error */}

    {message && !loading && (

      <div className="mt-5 bg-red-100 text-red-600 px-4 py-3 rounded-xl">

        {message}

      </div>

    )}
    </section>
   );
}

export default Workspace;