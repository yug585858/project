
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext.jsx";
import axios from "axios";

const Profile = () => {
  const { token, backendUrl } = useContext(ShopContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${backendUrl}/api/user/profile`, {
          headers: { token },
        });
        if (res.data.success) {
          setUser(res.data.user);
        } else {
          setError(res.data.message || "Failed to fetch user profile");
        }
      } catch (err) {
        setError("Failed to fetch user profile");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchProfile();
    else setLoading(false);
  }, [token, backendUrl]);

  if (loading) return <div style={{ textAlign: "center", marginTop: 40 }}>Loading...</div>;
  if (error) return <div style={{ color: "red", textAlign: "center", marginTop: 40 }}>{error}</div>;
  if (!user) return <div style={{ textAlign: "center", marginTop: 40 }}>No user data found.</div>;

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: 24, border: "1px solid #eee", borderRadius: 8 }}>
      <h2>User Profile</h2>
      <div style={{ marginBottom: 12 }}>
        <strong>Name:</strong> {user.name}
      </div>
      <div style={{ marginBottom: 12 }}>
        <strong>Email:</strong> {user.email}
      </div>
    </div>
  );
};

export default Profile;
