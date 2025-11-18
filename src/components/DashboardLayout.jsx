import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { User, Settings, LogOut } from "lucide-react";

export default function DashboardLayout() {
  const { user, userTier, signOut, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left Sidebar - Profile Card */}
          <aside className="col-span-12 lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-8">
              {/* Avatar */}
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-900" />
                </div>
              </div>

              {/* Name & Email */}
              <div className="text-center mb-6">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {user?.user_metadata?.full_name ||
                    user?.email?.split("@")[0] ||
                    "BCBA"}
                </h3>
                <p className="text-sm text-gray-500 truncate">{user?.email}</p>
              </div>

              {/* Edit Profile Button */}
              <Link
                to="/dashboard/profile"
                className={`block w-full text-center px-4 py-2 rounded-lg text-sm font-medium transition mb-3 ${
                  location.pathname === "/dashboard/profile"
                    ? "bg-accent text-gray-900"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Settings className="w-4 h-4 inline-block mr-2" />
                Edit Profile
              </Link>

              {/* Tier Badge */}
              <div
                className={`text-center py-2 px-4 rounded text-xs font-semibold mb-3 ${
                  userTier === "paid"
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {userTier === "paid" ? "✓ PREMIUM MEMBER" : "STANDARD PLAN"}
              </div>

              {/* Sign Out */}
              <button
                onClick={signOut}
                className="w-full text-center px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition"
              >
                <LogOut className="w-4 h-4 inline-block mr-2" />
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="col-span-12 lg:col-span-9">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
