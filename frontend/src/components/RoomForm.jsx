import { useState, useRef, useEffect } from "react";

const emptyForm = { roomNo: "", block: "", capacity: "", roomType: "" };

function AutoComplete({ name, placeholder, value, onChange, suggestions, required }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const matches = suggestions.filter(
    (s) => s.toLowerCase().includes(value.toLowerCase()) && s !== value
  );

  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="autocomplete-wrap" ref={ref}>
      <input
        name={name}
        placeholder={placeholder}
        value={value}
        autoComplete="off"
        required={required}
        onChange={(e) => { onChange(e); setOpen(true); }}
        onFocus={() => setOpen(true)}
      />
      {open && matches.length > 0 && (
        <ul className="autocomplete-list">
          {matches.map((s) => (
            <li
              key={s}
              onMouseDown={() => {
                onChange({ target: { name, value: s } });
                setOpen(false);
              }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RoomForm({ initial, onSave, onCancel, existingRooms = [] }) {
  const [form, setForm] = useState(
    initial
      ? { roomNo: initial.roomNo, block: initial.block, capacity: String(initial.capacity), roomType: initial.roomType }
      : emptyForm
  );
  const [saving, setSaving] = useState(false);

  const roomNos = [...new Set(existingRooms.map((r) => r.roomNo))];
  const blocks  = [...new Set(existingRooms.map((r) => r.block))];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onSave({ ...form, capacity: Number(form.capacity) });
    setSaving(false);
    if (ok && !initial) setForm(emptyForm);
  };

  return (
    <form className="card room-form form-animate" onSubmit={handleSubmit}>
      <h3>{initial ? `Edit Room #${initial.id}` : "Add Room"}</h3>

      <AutoComplete
        name="roomNo"
        placeholder="Room No"
        value={form.roomNo}
        onChange={handleChange}
        suggestions={roomNos}
        required
      />

      <AutoComplete
        name="block"
        placeholder="Block"
        value={form.block}
        onChange={handleChange}
        suggestions={blocks}
        required
      />

      <select name="capacity" value={form.capacity} onChange={handleChange} required>
        <option value="">Select Capacity</option>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <option key={n} value={n}>{n} {n === 1 ? "Person" : "Persons"}</option>
        ))}
      </select>

      <select name="roomType" value={form.roomType} onChange={handleChange} required>
        <option value="">Select Room Type</option>
        <option value="Single">Single</option>
        <option value="Double">Double</option>
        <option value="Triple">Triple</option>
      </select>

      <div className="row">
        <button type="submit" disabled={saving} className={saving ? "saving" : ""}>
          {saving ? "Saving…" : initial ? "Update" : "Add Room"}
        </button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default RoomForm;
