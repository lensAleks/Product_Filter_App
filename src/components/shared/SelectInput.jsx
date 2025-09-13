import React from "react";

function SelectInput({id, label, value, options, onChange }) {
  return (
    <div className="filter-item">
      <label htmlFor={id}>{label}</label>
      <select id={id}  value={value} onChange={e => onChange(e.target.value)}>
        <option value="">All</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}


export default SelectInput;