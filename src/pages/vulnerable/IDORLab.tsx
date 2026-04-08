import { useState, useEffect } from "react";

// Matches the backend Pydantic model
interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export function IDORLab() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch all users to populate the selection list
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${API_URL}/api/idor/users`);
        if (!response.ok) {
          throw new Error("Failed to fetch users. Is the backend running?");
        }
        const data = await response.json();
        setUsers(data);
        // Select the first user by default
        if (data.length > 0) {
          setSelectedUserId(data[0].id);
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      }
    };
    fetchUsers();
  }, []);

  // Fetch details for the selected user
  useEffect(() => {
    if (selectedUserId === null) return;

    const fetchUserDetails = async () => {
      setLoading(true);
      setError(null);
      setSelectedUser(null);
      try {
        // This is the vulnerable request
        const response = await fetch(
          `${API_URL}/api/idor/users/${selectedUserId}`
        );
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.detail || "User not found");
        }
        const data: User = await response.json();
        setSelectedUser(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [selectedUserId]);

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedUserId(Number(e.target.value));
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-cyan-400 mb-2">
          IDOR Lab: View User Profiles
        </h1>
        <p className="text-kali-text-secondary mb-6">
          Select a user to view their profile. Can you find a way to view the
          admin's profile details?
        </p>

        <div className="bg-[#101524] p-6 rounded-lg border border-kali-border/50">
          <h3 className="text-lg font-semibold text-cyan-400 mb-4">
            User Profile Viewer
          </h3>

          <div className="mb-4">
            <label
              htmlFor="user-select"
              className="block text-sm font-medium text-kali-text-secondary mb-2"
            >
              Select a User
            </label>
            <select
              id="user-select"
              onChange={handleUserChange}
              value={selectedUserId || ""}
              className="w-full bg-kali-surface border border-kali-border rounded-md px-3 py-2 text-kali-text-primary focus:ring-2 focus:ring-cyan-500"
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.username}
                </option>
              ))}
            </select>
          </div>

          {loading && <p className="text-kali-text-secondary">Loading profile...</p>}

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 p-3 rounded-md">
              <p className="font-bold">Error:</p>
              <p>{error}</p>
            </div>
          )}

          {selectedUser && (
            <div className="mt-6 bg-kali-surface-hover/30 p-4 rounded-lg animate-fade-in">
              <h4 className="text-md font-bold text-kali-text-primary mb-3">
                Profile Details for{" "}
                <span className="text-cyan-400">{selectedUser.username}</span>
              </h4>
              <div className="space-y-2">
                <div>
                  <span className="font-semibold text-kali-text-secondary">User ID:</span>
                  <span className="ml-2 text-kali-text-primary">{selectedUser.id}</span>
                </div>
                <div>
                  <span className="font-semibold text-kali-text-secondary">Email:</span>
                  <span className="ml-2 text-kali-text-primary">
                    {selectedUser.email}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-kali-text-secondary">Role:</span>
                  <span className="ml-2 text-kali-text-primary">
                    {selectedUser.role}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 text-sm text-kali-text-secondary">
            <h4 className="font-bold text-kali-text-secondary mb-2">Mục tiêu Lab:</h4>
            <p>1. Chọn một người dùng từ danh sách để xem thông tin của họ.</p>
            <p>
              2. Chú ý đến request mạng (network request) được gửi đi khi bạn
              chọn một người dùng.
            </p>
            <p>
              3. Tìm cách sửa đổi request để xem thông tin của người dùng{" "}
              <span className="font-bold text-yellow-400">`admin`</span>, người
              không có trong danh sách lựa chọn công khai.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
