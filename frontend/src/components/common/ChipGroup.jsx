// Row of toggle chips. Single select: value = id. Multi select: value = array of ids.
import React from 'react';

export default function ChipGroup({
  options,
  value,
  onChange,
  multiple = false,
  className = 'chip-row',
  style,
}) {
  const isActive = (id) => (multiple ? value.includes(id) : value === id);

  const handleClick = (id) => {
    if (!multiple) return onChange(id);
    return onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  };

  return (
    <div className={className} style={style}>
      {options.map((opt) => {
        const id = typeof opt === 'string' ? opt : opt.id;
        const label = typeof opt === 'string' ? opt : opt.label;
        return (
          <button
            key={id}
            type="button"
            className={`filter-chip ${isActive(id) ? 'active' : ''}`}
            onClick={() => handleClick(id)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
