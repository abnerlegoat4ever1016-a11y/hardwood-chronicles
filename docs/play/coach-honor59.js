// The award freezes on the last regular-season day. A later hire at the same
// club cannot inherit the honor. Older worlds identified a tenure by club
// and generation before the coaching database was introduced.
export function coachHonor59(w,year,row,catalog=w.bench44?.catalog){
  const team=row.team??row.id,generation=row.coachGeneration;
  const honor=w.agency?.coachAwards44?.find(x=>x.year===year&&x.team===team&&!x.title);
  const key=row.coachKey??honor?.key;
  const saved=row.coachName?.trim()||catalog?.[key]?.name;
  if(saved)return {key,name:saved};
  if(Number.isInteger(generation)){
    const former=w.agency?.staffHistory?.find(h=>h.role==='coach'&&h.team===team&&h.generation===generation);
    const tenure=former??w.teams?.[team]?.office?.coach;
    if(tenure?.generation===generation&&(!key||key===tenure.key44))
      return {key:tenure.key44,name:tenure.name||catalog?.[tenure.key44]?.name};
  }
  return {key};
}

export function coachLabel59(w,year,row,en){
  return coachHonor59(w,year,row).name||(en?'Name not recorded':'姓名未存档');
}

// Read old announcements as written to the ledger, without changing replay
// state or treating a current club's coach as last season's winner.
export function coachNotice59(w,text,date,en){
  if(!text?.startsWith('年度最佳教练 · '))return text;
  const [,club,recorded]=text.split(' · ');
  if(!recorded)return text;
  const legacy=/^第 (\d+) 任模拟教练$/.exec(recorded);
  let name=recorded;
  if(legacy){
    const season=w.history?.find(s=>s.awardCalendar?.announced?.coach===date);
    const cal=season?.awardCalendar??(w.awardCalendar?.announced?.coach===date?w.awardCalendar:null);
    const year=cal?.year??season?.year;
    const row=(cal?.published?.coach??season?.awards?.coach??[]).find(x=>x.coachGeneration===Number(legacy[1]));
    name=coachLabel59(w,year,row??{},en);
  }
  return [en?'Coach of the Year':'年度最佳教练',name,club].join(' · ');
}
