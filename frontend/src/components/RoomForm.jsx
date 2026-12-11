import { useState } from "react";

const emptyForm = { roomNo: "", block: "", capacity: "", roomType: "" };

function RoomForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? { roomNo: initial.roomNo, block: initial.block, capacity: initial.capacity, roomType: initial.roomType }
      : emptyForm
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave({ ...form, capacity: Number(form.capacity) });
    if (ok && !initial) setForm(emptyForm);
  };

  return (
    <form className="card room-form" onSubmit={handleSubmit}>
      <h3>{initial ? `Edit Room #${initial.id}` : "Add Room"}</h3>
      <input name="roomNo" placeholder="Room No" value={form.roomNo} onChange={handleChange} required />
      <input name="block" placeholder="Block" value={form.block} onChange={handleChange} required />
      <input name="capacity" type="number" placeholder="Capacity" value={form.capacity} onChange={handleChange} required min={1} />
      <select name="roomType" value={form.roomType} onChange={handleChange} required>
        <option value="">Select Room Type</option>
        <option value="Single">Single</option>
        <option value="Double">Double</option>
        <option value="Triple">Triple</option>
      </select>
      <div className="row">
        <button type="submit">{initial ? "Update" : "Add"}</button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default RoomForm;
