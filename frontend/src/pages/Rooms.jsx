import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import RoomForm from "../components/RoomForm";

function Rooms() {
  const { isWarden } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadRooms = async () => {
    try {
      const { data } = await api.get("/rooms");
      setRooms(data);
      setError("");
    } catch {
      setError("Could not load rooms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRooms(); }, []);

  const handleSave = async (room) => {
    try {
      if (editing) {
        await api.put(`/rooms/${editing.id}`, room);
      } else {
        await api.post("/rooms", room);
      }
      setEditing(null);
      await loadRooms();
      return true;
    } catch (err) {
      setError(err.response?.status === 403 ? "Only wardens can do this" : "Save failed");
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    try {
      await api.delete(`/rooms/${id}`);
      await loadRooms();
    } catch (err) {
      setError(err.response?.status === 403 ? "Only wardens can do this" : "Delete failed");
    }
  };

  return (
    <div>
      <h2>Rooms</h2>
      {error && <p className="error">{error}</p>}

      {isWarden && (
        <RoomForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
          existingRooms={rooms}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : rooms.length === 0 ? (
        <p>No rooms yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Room No</th>
              <th>Block</th>
              <th>Capacity</th>
              <th>Room Type</th>
              {isWarden && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.roomNo}</td>
                <td>{r.block}</td>
                <td>{r.capacity}</td>
                <td>{r.roomType}</td>
                {isWarden && (
                  <td className="row">
                    <button className="secondary" onClick={() => setEditing(r)}>Edit</button>
                    <button className="danger" onClick={() => handleDelete(r.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Rooms;
