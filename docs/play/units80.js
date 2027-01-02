// Internal attributes and original scouting evidence use inches and pounds.
// Advance reports have already been converted by dimensions65.
export function physicalUnit(value,kind='height'){
  if(!Number.isFinite(value))return '—';
  const mass=kind==='weight';
  return Math.round(value*(mass?.45359237:2.54)*10)/10+(mass?' kg':' cm');
}
