// ─── SCREEN 3: STUDENT CLINICAL PROFILE ──────────────────────────────────

const ScreenStudentProfile = ({ student, onBack, role, initialTab, onNav, onViewSession }) => {
  const [activeTab, setActiveTab] = React.useState(initialTab || "overview");
  const [medsUnlocked, setMedsUnlocked] = React.useState(false);
  const [psychUnlocked, setPsychUnlocked] = React.useState(false);
  const isClinician = role === "clinician" || role === "admin";

  // Reset locks when student changes
  React.useEffect(() => {
    setMedsUnlocked(false);
    setPsychUnlocked(false);
    setActiveTab(initialTab || "overview");
  }, [student?.id]);

  const TABS = [
    { id:"overview",    label:"Overview" },
    { id:"sessions",    label:"Sessions" },
    { id:"medications", label:"Medications", gated: !isClinician },
    { id:"psychiatric", label:"Psychiatric",  gated: !isClinician },
    { id:"documents",   label:"Documents" },
    { id:"referrals",   label:"Referrals" },
    { id:"notes",       label:"Notes" },
  ];

  const severityBorder = { severe:T.red, moderate:T.amber, managed:T.blue, psychiatric:T.purple };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

      {/* BACK */}
      <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:T.textSecondary,fontSize:12,fontFamily:"Inter,sans-serif",padding:0,alignSelf:"flex-start"}}>
        <Icon name="arrowBack" size={13} color={T.textSecondary} />Student Records
      </button>

      {/* HEADER */}
      <div style={{background:T.cardBg,border:`0.5px solid ${T.border}`,borderRadius:8,padding:"18px 22px"}}>
        <div style={{display:"flex",alignItems:"flex-start",gap:16}}>
          <div style={{width:48,height:48,borderRadius:"50%",background:T.teal,color:"#fff",fontSize:16,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{student.initials}</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:6}}>
              <span style={{fontSize:20,fontWeight:500,color:T.textPrimary}}>{student.name}</span>
              {student.hasPsychRecord && <PsychBadge/>}
            </div>
            <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
              {[["Grade",student.grade],["DOB",student.dob],["Age",`${student.age} yrs`],["ID",student.id_num],["School",student.school],["Provider",student.provider]].map(([l,v])=>(
                <div key={l} style={{display:"flex",gap:5}}>
                  <span style={{fontSize:12,color:T.textMuted}}>{l}:</span>
                  <span style={{fontSize:12,color:T.textPrimary,fontWeight:500}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{display:"flex",borderBottom:`0.5px solid ${T.border}`,background:T.cardBg,borderRadius:"8px 8px 0 0",padding:"0 4px",overflowX:"auto"}}>
        {TABS.map(tab=>(
          <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{
            padding:"10px 16px",fontSize:13,fontWeight:activeTab===tab.id?500:400,
            color:activeTab===tab.id?T.textPrimary:T.textSecondary,
            borderBottom:activeTab===tab.id?`2px solid ${T.teal}`:"2px solid transparent",
            background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif",
            display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",
            opacity:tab.gated&&!isClinician?0.6:1,
          }}>
            {tab.label}
            {tab.gated && !isClinician && <Icon name="lock" size={10} color={T.purple}/>}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {activeTab==="overview" && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,alignItems:"start"}}>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <Card>
              <SectionLabel>Active Conditions</SectionLabel>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {student.conditions.map((c,i)=>(
                  <div key={i} style={{borderLeft:`3px solid ${severityBorder[c.severity]}`,paddingLeft:12,paddingTop:4,paddingBottom:4,background:c.severity==="psychiatric"?T.purpleLight:"transparent",borderRadius:"0 4px 4px 0"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:13,color:T.textPrimary,fontWeight:500}}>{c.label}</span>
                      {c.severity==="psychiatric"&&<PsychBadge/>}
                    </div>
                    <div style={{fontSize:12,color:T.textSecondary,marginTop:2}}>{c.detail}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionLabel>Current Medications</SectionLabel>
              <table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead><tr>{["Medication","Dose","Frequency","Last reviewed"].map(h=>(
                  <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"0 0 8px 0",textTransform:"uppercase",letterSpacing:"0.05em"}}>{h}</th>
                ))}</tr></thead>
                <tbody>
                  {student.medications.map((m,i)=>(
                    <tr key={i} style={{background:m.isPsych?T.purpleLight:m.status==="overdue"?T.amberLight:"transparent"}}>
                      <td style={{padding:"8px 0",fontSize:12,color:T.textPrimary,fontWeight:500}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>{m.name}{m.isPsych&&<PsychBadge/>}</div>
                      </td>
                      <td style={{padding:"8px 0",fontSize:12,color:T.textSecondary}}>{m.dose}</td>
                      <td style={{padding:"8px 0",fontSize:12,color:T.textSecondary}}>{m.freq}</td>
                      <td style={{padding:"8px 0"}}>
                        <span style={{fontSize:12,color:m.status==="overdue"?"#92400E":T.textSecondary,fontWeight:m.status==="overdue"?600:400}}>{m.reviewed}{m.status==="overdue"?" ⚠":""}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card>
              <SectionLabel>Learning Progress</SectionLabel>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {student.modules.map((m,i)=>{
                  const st = {complete:{bg:T.teal,color:"#fff",border:`1px solid ${T.teal}`},"in-progress":{bg:T.amberLight,color:"#92400E",border:`1px solid #FDE68A`},assigned:{bg:"transparent",color:T.textMuted,border:`1px solid ${T.border}`}}[m.status]||{bg:"transparent",color:T.textMuted,border:`1px solid ${T.border}`};
                  return <div key={i} style={{fontSize:11,fontWeight:500,padding:"4px 10px",borderRadius:4,background:st.bg,color:st.color,border:st.border,display:"flex",alignItems:"center",gap:4}}>
                    {m.id}{m.status==="complete"&&<Icon name="check" size={10} color="#fff"/>}{m.status==="in-progress"&&<span style={{fontSize:9}}>…</span>}
                  </div>;
                })}
              </div>
            </Card>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <Card>
              <SectionLabel>Recent Sessions</SectionLabel>
              {student.sessions.map((s,i)=>(
                <div key={i} onClick={()=>onViewSession&&onViewSession(s)} style={{
                  display:"flex",alignItems:"center",gap:10,padding:"8px 6px",
                  borderBottom:i<student.sessions.length-1?`0.5px solid ${T.border}`:"none",
                  background:s.attendance==="no-show"?T.redLight:s.attendance==="left-early"?T.amberLight+"80":"transparent",
                  borderRadius:4,cursor:"pointer",transition:"filter 0.1s",
                }}
                onMouseEnter={e=>e.currentTarget.style.filter="brightness(0.97)"}
                onMouseLeave={e=>e.currentTarget.style.filter="none"}>
                  <span style={{fontSize:11,color:T.textMuted,width:42,flexShrink:0}}>{s.date}</span>
                  <span style={{fontSize:12,color:T.textPrimary,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.module}</span>
                  <TypePill label={s.type} color={s.type==="Group"?T.blue:T.slate}/>
                  <span style={{fontSize:11,color:T.textMuted,width:28,flexShrink:0}}>{s.duration}</span>
                  <StatusPill status={s.attendance}/>
                </div>
              ))}
            </Card>

            <Card>
              <SectionLabel>Attendance Pattern — Last 8 Sessions</SectionLabel>
              <div style={{display:"flex",gap:8,marginBottom:10,alignItems:"center"}}>
                {student.attendanceDots.map((d,i)=><AttendanceDot key={i} state={d} size={10}/>)}
              </div>
              {student.attendanceDots.filter(d=>d==="amber").length>=2&&<Callout color="amber">{student.attendanceDots.filter(d=>d==="amber").length} of last 8 sessions: left early — flag for clinical review?</Callout>}
              {student.attendanceDots.filter(d=>d==="red").length>=2&&<Callout color="red">{student.attendanceDots.filter(d=>d==="red").length} no-shows in last 8 sessions — escalation may be needed.</Callout>}
              <div style={{display:"flex",gap:16,marginTop:10}}>
                {[["teal","Attended"],["amber","Left early"],["red","No-show"],["slate","Cancelled"]].map(([c,l])=>(
                  <div key={c} style={{display:"flex",alignItems:"center",gap:5}}><AttendanceDot state={c} size={8}/><span style={{fontSize:11,color:T.textMuted}}>{l}</span></div>
                ))}
              </div>
            </Card>

            {student.referrals.length>0&&(
              <Card>
                <SectionLabel>Active Referrals</SectionLabel>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {student.referrals.map((r,i)=>(
                    <div key={i} style={{border:`0.5px solid ${T.border}`,borderRadius:6,padding:"10px 12px",background:r.status==="Active"?T.blueLight:T.slateLight}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
                        <span style={{fontSize:13,fontWeight:500,color:T.textPrimary}}>{r.to}</span>
                        <StatusPill status={r.status.toLowerCase()}/>
                      </div>
                      <div style={{fontSize:11,color:T.textSecondary}}>{r.reason} · {r.date}</div>
                      <div style={{fontSize:11,color:T.textMuted,marginTop:4}}>{r.update}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* ── SESSIONS TAB ── */}
      {activeTab==="sessions"&&(
        <Card>
          <SectionLabel>All Sessions</SectionLabel>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Date","Module","Type","Duration","Attendance"].map(h=>(
              <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"6px 0",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`0.5px solid ${T.border}`}}>{h}</th>
            ))}</tr></thead>
            <tbody>
              {student.sessions.map((s,i)=>(
                <tr key={i} onClick={()=>onViewSession&&onViewSession(s)} style={{background:s.attendance==="no-show"?T.redLight:s.attendance==="left-early"?T.amberLight+"80":"transparent",cursor:"pointer",borderBottom:`0.5px solid ${T.border}`}}
                  onMouseEnter={e=>e.currentTarget.style.filter="brightness(0.97)"}
                  onMouseLeave={e=>e.currentTarget.style.filter="none"}>
                  <td style={{padding:"10px 0",fontSize:12,color:T.textPrimary}}>{s.date}</td>
                  <td style={{padding:"10px 0",fontSize:12,color:T.textPrimary}}>{s.module}</td>
                  <td style={{padding:"10px 0"}}><TypePill label={s.type} color={s.type==="Group"?T.blue:T.slate}/></td>
                  <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{s.duration}</td>
                  <td style={{padding:"10px 0"}}><StatusPill status={s.attendance}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* ── MEDICATIONS TAB ── */}
      {activeTab==="medications"&&(
        isClinician ? (
          medsUnlocked ? (
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:T.purpleLight,border:`1px solid #DDD6FE`,borderLeft:`3px solid ${T.purple}`,borderRadius:6,padding:"12px 16px",display:"flex",alignItems:"center",gap:10}}>
                <Icon name="lock" size={14} color={T.purple}/>
                <span style={{fontSize:12,color:"#5B21B6"}}>Medication records — access logged. Session expires in 15 minutes.</span>
                <PsychBadge/>
              </div>
              <Card>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                  <SectionLabel>All Medications</SectionLabel>
                  <Btn variant="primary" style={{fontSize:12,padding:"5px 12px"}}><Icon name="plus" size={12} color="#fff"/>Add medication</Btn>
                </div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead><tr>{["Medication","Dose","Frequency","Prescriber","Start date","Status","Last reviewed"].map(h=>(
                    <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"6px 0",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`0.5px solid ${T.border}`}}>{h}</th>
                  ))}</tr></thead>
                  <tbody>
                    {[
                      {name:"Adderall XR",dose:"10mg",freq:"Daily AM",prescriber:"Dr. Kapoor",start:"Jan 2024",status:"active",reviewed:"Mar 2026",isPsych:false},
                      {name:"Albuterol inhaler",dose:"2 puffs",freq:"As needed",prescriber:"Dr. Rivera",start:"Sep 2022",status:"active",reviewed:"Apr 2026",isPsych:false},
                      {name:"Fluoxetine",dose:"20mg",freq:"Daily AM",prescriber:"Dr. Kapoor",start:"Mar 2025",status:"overdue",reviewed:"Jan 2026",isPsych:true},
                      {name:"Melatonin",dose:"3mg",freq:"Nightly",prescriber:"Dr. Rivera",start:"Nov 2023",status:"active",reviewed:"Feb 2026",isPsych:false},
                    ].map((m,i)=>(
                      <tr key={i} style={{borderBottom:`0.5px solid ${T.border}`,background:m.isPsych?T.purpleLight:m.status==="overdue"?T.amberLight:"transparent"}}>
                        <td style={{padding:"10px 0",fontSize:12,fontWeight:500,color:T.textPrimary}}>
                          <div style={{display:"flex",alignItems:"center",gap:6}}>{m.name}{m.isPsych&&<PsychBadge/>}</div>
                        </td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.dose}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.freq}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.prescriber}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.start}</td>
                        <td style={{padding:"10px 0"}}><StatusPill status={m.status}/></td>
                        <td style={{padding:"10px 0",fontSize:12,color:m.status==="overdue"?"#92400E":T.textSecondary,fontWeight:m.status==="overdue"?600:400}}>{m.reviewed}{m.status==="overdue"?" ⚠":""}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Card style={{borderLeft:`3px solid ${T.purple}`,background:T.purpleLight}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  <SectionLabel>Psychiatric Medications</SectionLabel>
                  <PsychBadge/>
                </div>
                <div style={{fontSize:12,color:"#5B21B6",marginBottom:12}}>Records protected under 42 CFR Part 2. Disclosure requires specific written consent.</div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead><tr>{["Medication","Dose","Indication","Side effects noted","Prescriber"].map(h=>(
                    <th key={h} style={{fontSize:10,fontWeight:600,color:T.purple,textAlign:"left",padding:"6px 0",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`1px solid #DDD6FE`}}>{h}</th>
                  ))}</tr></thead>
                  <tbody>
                    {[
                      {name:"Fluoxetine 20mg",dose:"Daily AM",indication:"Generalized Anxiety Disorder",sideEffects:"Mild insomnia (reported)",prescriber:"Dr. Kapoor"},
                    ].map((m,i)=>(
                      <tr key={i}>
                        <td style={{padding:"10px 0",fontSize:12,fontWeight:500,color:T.textPrimary}}>{m.name}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.dose}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.indication}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.sideEffects}</td>
                        <td style={{padding:"10px 0",fontSize:12,color:T.textSecondary}}>{m.prescriber}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          ) : (
            <PasskeyGate label="Medications — Clinician Access Required" onUnlock={()=>setMedsUnlocked(true)}/>
          )
        ) : (
          <Card style={{padding:"32px 24px",textAlign:"center",background:T.purpleLight}}>
            <Icon name="lock" size={24} color={T.purple}/>
            <div style={{fontSize:14,fontWeight:500,color:T.purple,marginTop:12}}>Access restricted</div>
            <div style={{fontSize:12,color:"#5B21B6",marginTop:6}}>Medication records require clinician or admin role.</div>
          </Card>
        )
      )}

      {/* ── PSYCHIATRIC TAB ── */}
      {activeTab==="psychiatric"&&(
        isClinician ? (
          psychUnlocked ? (
            <div style={{background:T.purpleLight,borderRadius:8,padding:20,display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:"#fff",border:`1px solid #DDD6FE`,borderLeft:`3px solid ${T.purple}`,borderRadius:6,padding:"12px 16px",display:"flex",alignItems:"flex-start",gap:10}}>
                <Icon name="lock" size={14} color={T.purple}/>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:T.purple,marginBottom:3}}>Psychiatric Records — Restricted Access</div>
                  <div style={{fontSize:12,color:"#5B21B6",lineHeight:1.6}}>This section contains psychiatric records protected under 42 CFR Part 2. Access is restricted and fully logged. Unauthorized disclosure is prohibited by federal law.</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[
                  {title:"Diagnoses",rows:[
                    {label:"F41.1 — Generalized Anxiety Disorder",meta:"Confirmed Mar 2025 · Active"},
                    {label:"F90.0 — ADHD, predominantly inattentive",meta:"Confirmed Jan 2024 · Active"},
                  ]},
                  {title:"Treatment Plan",rows:[
                    {label:"Goal: Reduce anxiety episodes to < 2/week",meta:"Target: Jun 2026"},
                    {label:"Intervention: CBT + school-based support",meta:"Ongoing · Dr. Kapoor"},
                    {label:"Next review",meta:"Jun 15, 2026"},
                  ]},
                  {title:"Crisis History",rows:[
                    {label:"No crisis events on record",meta:""},
                  ]},
                  {title:"Consent Status",rows:[
                    {label:"Parent/guardian consent",meta:"On file — signed Jan 14, 2026"},
                    {label:"Student assent (age 16)",meta:"On file — signed Jan 14, 2026"},
                    {label:"Receiving providers authorized",meta:"Dr. Kapoor, Dr. Rivera"},
                  ]},
                ].map((section,i)=>(
                  <div key={i} style={{background:"#fff",borderRadius:6,padding:"14px 16px",border:`0.5px solid #DDD6FE`}}>
                    <SectionLabel>{section.title}</SectionLabel>
                    {section.rows.map((row,j)=>(
                      <div key={j} style={{marginBottom:10}}>
                        <div style={{fontSize:13,color:T.textPrimary,fontWeight:500}}>{row.label}</div>
                        {row.meta&&<div style={{fontSize:11,color:T.textSecondary,marginTop:2}}>{row.meta}</div>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{background:"#fff",borderRadius:6,padding:"14px 16px",border:`0.5px solid #DDD6FE`}}>
                <SectionLabel>Therapeutic Notes</SectionLabel>
                {[
                  {date:"Apr 28, 2026",note:"Student reports increased anxiety ahead of standardized testing. CBT grounding techniques reviewed. Safety plan current.",author:"Dr. Kapoor, MD"},
                  {date:"Mar 15, 2026",note:"Medication check-in: Fluoxetine tolerated well, mild insomnia persists. Dose maintained. Follow-up in 6 weeks.",author:"Dr. Kapoor, MD"},
                  {date:"Feb 10, 2026",note:"Initial psychiatric evaluation. Diagnosed GAD F41.1. Fluoxetine 20mg initiated. CBT referral placed.",author:"Dr. Kapoor, MD"},
                ].map((n,i)=>(
                  <div key={i} style={{borderBottom:i<2?`0.5px solid #EDE9FE`:"none",paddingBottom:12,marginBottom:12}}>
                    <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:4}}>
                      <span style={{fontSize:11,color:T.purple,fontWeight:600}}>{n.date}</span>
                      <span style={{fontSize:11,color:T.textMuted}}>{n.author}</span>
                    </div>
                    <div style={{fontSize:12,color:T.textPrimary,lineHeight:1.6}}>{n.note}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <PasskeyGate label="Psychiatric Records — 42 CFR Part 2 Protected" onUnlock={()=>setPsychUnlocked(true)}/>
          )
        ) : (
          <Card style={{padding:"32px 24px",textAlign:"center",background:T.purpleLight}}>
            <Icon name="lock" size={24} color={T.purple}/>
            <div style={{fontSize:14,fontWeight:500,color:T.purple,marginTop:12}}>Access restricted</div>
            <div style={{fontSize:12,color:"#5B21B6",marginTop:6}}>Psychiatric records require clinician or admin role.</div>
          </Card>
        )
      )}

      {/* ── DOCUMENTS TAB ── */}
      {activeTab==="documents"&&<DocumentsTab student={student}/>}

      {/* ── REFERRALS TAB ── */}
      {activeTab==="referrals"&&(
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{display:"flex",justifyContent:"flex-end"}}>
            <Btn variant="primary" style={{fontSize:12}}><Icon name="plus" size={12} color="#fff"/>New referral</Btn>
          </div>
          {(student.referrals.length>0?student.referrals:[{to:"No referrals on file",date:"",reason:"",status:"",update:""}]).map((r,i)=>(
            r.to==="No referrals on file" ? (
              <Card key={i} style={{textAlign:"center",padding:"32px",color:T.textMuted,fontSize:13}}>No referrals on file</Card>
            ) : (
              <Card key={i}>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:8}}>
                  <div>
                    <div style={{fontSize:14,fontWeight:600,color:T.textPrimary}}>{r.to}</div>
                    <div style={{fontSize:12,color:T.textSecondary,marginTop:2}}>{r.reason}</div>
                  </div>
                  <StatusPill status={r.status.toLowerCase()}/>
                </div>
                <div style={{display:"flex",gap:20}}>
                  <div><div style={{fontSize:10,color:T.textMuted}}>Referred</div><div style={{fontSize:12,color:T.textPrimary}}>{r.date}</div></div>
                  <div><div style={{fontSize:10,color:T.textMuted}}>Last update</div><div style={{fontSize:12,color:T.textPrimary}}>{r.update}</div></div>
                </div>
              </Card>
            )
          ))}
        </div>
      )}

      {/* ── NOTES TAB ── */}
      {activeTab==="notes"&&<NotesTab student={student}/>}

      {/* BOTTOM BAR */}
      <div style={{position:"sticky",bottom:0,background:T.cardBg,borderTop:`0.5px solid ${T.border}`,marginTop:8,padding:"12px 0",display:"flex",alignItems:"center",gap:10}}>
        <Btn variant="primary"><Icon name="notepad" size={13} color="#fff"/>Log a visit</Btn>
        <Btn variant="outline"><Icon name="submit" size={13} color={T.textSecondary}/>Submit referral</Btn>
        <Btn variant="outline">Message care team</Btn>
        <button style={{marginLeft:"auto",fontSize:12,color:T.teal,background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif"}} onClick={()=>{}}>Add note →</button>
      </div>
    </div>
  );
};

// ─── DOCUMENTS TAB ────────────────────────────────────────────────────────
const DocumentsTab = ({ student }) => {
  const [selected, setSelected] = React.useState(0);
  const docs = [
    {name:"Annual Physical Exam 2025",type:"PDF",size:"2.4 MB",date:"Mar 5, 2025",status:"reviewed",hasPsych:false,uploader:"Dr. Rivera, MD"},
    {name:"Consent to Treat — Mental Health",type:"PDF",size:"340 KB",date:"Jan 14, 2026",status:"active",hasPsych:true,uploader:"Parent/Guardian"},
    {name:"IEP — Academic Accommodations",type:"PDF",size:"1.1 MB",date:"Aug 22, 2025",status:"active",hasPsych:false,uploader:"Lincoln High School"},
    {name:"Vision Screening 2025",type:"PDF",size:"280 KB",date:"Nov 10, 2025",status:"reviewed",hasPsych:false,uploader:"School Nurse"},
  ];
  const doc = docs[selected];
  return (
    <div className="t-splitpane" style={{display:"flex",gap:0,height:480,border:`0.5px solid ${T.border}`,borderRadius:8,overflow:"hidden"}}>
      <div style={{width:240,minWidth:240,borderRight:`0.5px solid ${T.border}`,background:"#FAFBFC",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"10px 12px",borderBottom:`0.5px solid ${T.border}`,fontSize:10,fontWeight:600,color:T.textMuted,textTransform:"uppercase",letterSpacing:"0.07em"}}>Documents ({docs.length})</div>
        {docs.map((d,i)=>(
          <div key={i} onClick={()=>setSelected(i)} style={{
            padding:"10px 12px",cursor:"pointer",borderBottom:`0.5px solid ${T.border}`,
            borderLeft:`2.5px solid ${selected===i?T.teal:"transparent"}`,
            background:selected===i?"#EAF1FA":"transparent",transition:"background 0.1s",
          }}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
              <div style={{width:24,height:28,background:T.redLight,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:7,fontWeight:700,color:T.red,flexShrink:0}}>PDF</div>
              <div style={{fontSize:12,fontWeight:500,color:T.textPrimary,lineHeight:1.3}}>{d.name}</div>
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center",marginLeft:30}}>
              <span style={{fontSize:10,color:T.textMuted}}>{d.date}</span>
              {d.hasPsych&&<PsychBadge/>}
              <StatusPill status={d.status}/>
            </div>
          </div>
        ))}
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:T.cardBg}}>
        <div style={{padding:"14px 18px",borderBottom:`0.5px solid ${T.border}`,flexShrink:0}}>
          <div style={{fontSize:14,fontWeight:600,color:T.textPrimary,marginBottom:4}}>{doc.name}</div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{fontSize:11,color:T.textMuted}}>{doc.type} · {doc.size}</span>{doc.hasPsych&&<PsychBadge/>}<StatusPill status={doc.status}/></div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"14px 18px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0,border:`0.5px solid ${T.border}`,borderRadius:6,overflow:"hidden",marginBottom:16}}>
            {[["Student",student.name],["Date",doc.date],["Uploaded by",doc.uploader],["File size",doc.size]].map(([l,v],i)=>(
              <div key={i} style={{padding:"10px 14px",borderBottom:i<2?`0.5px solid ${T.border}`:"none",borderRight:i%2===0?`0.5px solid ${T.border}`:"none"}}>
                <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:3}}>{l}</div>
                <div style={{fontSize:13,color:T.textPrimary}}>{v}</div>
              </div>
            ))}
          </div>
          {/* Document preview placeholder */}
          <div style={{background:"#F8FAFC",border:`0.5px solid ${T.border}`,borderRadius:6,height:180,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
            <div style={{width:40,height:48,background:T.redLight,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:T.red}}>PDF</div>
            <div style={{fontSize:12,color:T.textMuted}}>Preview not available in demo</div>
            <Btn variant="outline" style={{fontSize:11,padding:"4px 12px"}}><Icon name="download" size={12} color={T.textSecondary}/>Download</Btn>
          </div>
        </div>
        <div style={{padding:"10px 18px",borderTop:`0.5px solid ${T.border}`,display:"flex",gap:8,background:"#FAFBFC",flexShrink:0}}>
          <Btn variant="primary" style={{fontSize:12}}>Mark reviewed</Btn>
          <Btn variant="outline" style={{fontSize:12}}><Icon name="transfer" size={12} color={T.textSecondary}/>Request transfer</Btn>
          <Btn variant="outline" style={{fontSize:12}}><Icon name="download" size={12} color={T.textSecondary}/>Download</Btn>
        </div>
      </div>
    </div>
  );
};

// ─── NOTES TAB ────────────────────────────────────────────────────────────
const NotesTab = ({ student }) => {
  const [newNote, setNewNote] = React.useState("");
  const [saved, setSaved] = React.useState(false);
  const [notes, setNotes] = React.useState([
    {date:"Apr 28, 2026",author:"Taylor Chesney, RN",body:"Student expressed increased worry about upcoming exams. Reviewed breathing techniques. Encouraged student to reach out to counselor. Safety plan reviewed — no concerns."},
    {date:"Apr 14, 2026",author:"Taylor Chesney, RN",body:"No-show for group session. Attempted contact via school admin — student was absent from school that day. Will follow up next session."},
  ]);
  const handleSave = () => {
    if (!newNote.trim()) return;
    setNotes(n=>[{date:"May 4, 2026",author:"Taylor Chesney, RN · Lincoln High School",body:newNote},...n]);
    setNewNote("");
    setSaved(true);
    setTimeout(()=>setSaved(false),2000);
  };
  return (
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Card>
        <SectionLabel>Add Note</SectionLabel>
        <textarea value={newNote} onChange={e=>setNewNote(e.target.value)} placeholder={`Add a clinical note for ${student.name}...`}
          style={{width:"100%",minHeight:100,padding:"12px 14px",border:`0.5px solid ${T.border}`,borderRadius:6,fontSize:13,color:T.textPrimary,fontFamily:"Inter,sans-serif",resize:"vertical",outline:"none",background:"#FAFCFF",lineHeight:1.6}}
        />
        <div style={{display:"flex",alignItems:"center",gap:10,marginTop:10}}>
          <Btn variant="primary" onClick={handleSave}>{saved?<><Icon name="check" size={13} color="#fff"/>Saved</>:"Save note"}</Btn>
          <span style={{fontSize:11,color:T.textMuted}}>Logged as Taylor Chesney · Lincoln High School</span>
        </div>
      </Card>
      {notes.map((n,i)=>(
        <Card key={i}>
          <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:8}}>
            <span style={{fontSize:12,fontWeight:600,color:T.teal}}>{n.date}</span>
            <span style={{fontSize:11,color:T.textMuted}}>{n.author}</span>
          </div>
          <div style={{fontSize:13,color:T.textPrimary,lineHeight:1.7}}>{n.body}</div>
        </Card>
      ))}
    </div>
  );
};

// ─── SCREEN: CONSENT FORMS ────────────────────────────────────────────────
const ScreenConsentForms = ({ onNav }) => {
  const [selected, setSelected] = React.useState(null);
  const forms = [
    {id:1,student:"Marcus Thompson",school:"Lincoln High",form:"Mental Health Services Consent",signed:"Jan 14, 2026",expires:"Jan 14, 2027",status:"active",hasPsych:true,signedBy:"David Thompson (Parent)"},
    {id:2,student:"Marcus Thompson",school:"Lincoln High",form:"42 CFR Part 2 Disclosure Authorization",signed:"Jan 14, 2026",expires:"Jan 14, 2027",status:"active",hasPsych:true,signedBy:"David Thompson (Parent)"},
    {id:3,student:"Linh Nguyen",school:"Westview Middle",form:"Telehealth Consent Form",signed:"Sep 5, 2025",expires:"Sep 5, 2026",status:"active",hasPsych:false,signedBy:"Minh Nguyen (Parent)"},
    {id:4,student:"Marcus Thompson",school:"Lincoln High",form:"Records Release — Dr. Rivera",signed:"Mar 1, 2026",expires:"Mar 1, 2027",status:"active",hasPsych:false,signedBy:"David Thompson (Parent)"},
    {id:5,student:"Devon Carter",school:"Lincoln High",form:"Mental Health Services Consent",signed:"Aug 20, 2025",expires:"Aug 20, 2026",status:"expiring",hasPsych:true,signedBy:"Rosalind Carter (Parent)"},
    {id:6,student:"Jordan Kim",school:"Lincoln High",form:"Emergency Contact Authorization",signed:"Aug 15, 2024",expires:"Aug 15, 2025",status:"expired",hasPsych:false,signedBy:"Jin Kim (Parent)"},
  ];
  const f = forms.find(x=>x.id===selected);
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",gap:6}}>
          {["All","Active","Expiring","Expired"].map(s=>(
            <button key={s} style={{fontSize:12,padding:"4px 12px",borderRadius:5,background:"#fff",border:`0.5px solid ${T.border}`,cursor:"pointer",color:T.textSecondary,fontFamily:"Inter,sans-serif"}}>{s}</button>
          ))}
        </div>
        <Btn variant="primary" style={{fontSize:12}}><Icon name="plus" size={12} color="#fff"/>Request new consent</Btn>
      </div>
      <div style={{display:"flex",gap:12,alignItems:"start"}}>
        <Card noPad style={{flex:1}}>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead>
              <tr style={{background:"#F8FAFB"}}>
                {["Student","Form","Signed by","Signed date","Expires","Status",""].map(h=>(
                  <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"10px 16px",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`0.5px solid ${T.border}`,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {forms.map((f,i)=>(
                <tr key={f.id} onClick={()=>setSelected(f.id===selected?null:f.id)} style={{
                  cursor:"pointer",borderBottom:`0.5px solid ${T.border}`,
                  background:selected===f.id?T.tealLight:f.status==="expired"?T.redLight+"80":f.status==="expiring"?T.amberLight+"80":"transparent",
                  transition:"filter 0.1s",
                }}
                onMouseEnter={e=>e.currentTarget.style.filter="brightness(0.97)"}
                onMouseLeave={e=>e.currentTarget.style.filter="none"}>
                  <td style={{padding:"11px 16px",fontSize:13,fontWeight:500,color:T.textPrimary}}>{f.student}</td>
                  <td style={{padding:"11px 16px"}}>
                    <div style={{fontSize:12,color:T.textPrimary}}>{f.form}</div>
                    {f.hasPsych&&<div style={{marginTop:3}}><PsychBadge/></div>}
                  </td>
                  <td style={{padding:"11px 16px",fontSize:12,color:T.textSecondary}}>{f.signedBy}</td>
                  <td style={{padding:"11px 16px",fontSize:12,color:T.textMuted}}>{f.signed}</td>
                  <td style={{padding:"11px 16px",fontSize:12,color:f.status==="expired"?"#991B1B":f.status==="expiring"?"#92400E":T.textMuted,fontWeight:f.status!=="active"?600:400}}>{f.expires}</td>
                  <td style={{padding:"11px 16px"}}><StatusPill status={f.status}/></td>
                  <td style={{padding:"11px 16px"}}>
                    <div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}>
                      <button style={{fontSize:11,padding:"3px 8px",borderRadius:4,border:`0.5px solid ${T.border}`,background:"#fff",cursor:"pointer",color:T.textSecondary,fontFamily:"Inter,sans-serif"}}>View</button>
                      {(f.status==="expiring"||f.status==="expired")&&(
                        <button style={{fontSize:11,padding:"3px 8px",borderRadius:4,border:`0.5px solid #FDE68A`,background:T.amberLight,cursor:"pointer",color:"#92400E",fontFamily:"Inter,sans-serif"}}>Renew</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        {f&&(
          <Card style={{width:280,flexShrink:0}}>
            <SectionLabel>Consent Detail</SectionLabel>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[["Student",f.student],["School",f.school],["Form",f.form],["Signed by",f.signedBy],["Signed",f.signed],["Expires",f.expires]].map(([l,v])=>(
                <div key={l}>
                  <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:2}}>{l}</div>
                  <div style={{fontSize:12,color:T.textPrimary}}>{v}</div>
                </div>
              ))}
              {f.hasPsych&&<div style={{marginTop:4}}><PsychBadge/></div>}
              <StatusPill status={f.status}/>
              <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
                <Btn variant="primary" style={{fontSize:12,justifyContent:"center"}}><Icon name="download" size={12} color="#fff"/>Download PDF</Btn>
                {(f.status==="expiring"||f.status==="expired")&&<Btn variant="amber" style={{fontSize:12,justifyContent:"center"}}>Request renewal</Btn>}
              </div>
            </div>
          </Card>
        )}
      </div>
      <div style={{background:"#F8FAFC",border:`0.5px solid ${T.border}`,borderRadius:6,padding:"8px 14px",display:"flex",alignItems:"center",gap:8,fontSize:11,color:T.textMuted}}>
        <Icon name="shield" size={12} color={T.textMuted}/>
        Consent forms containing psychiatric data are governed by 42 CFR Part 2 in addition to HIPAA. Access is logged.
      </div>
    </div>
  );
};

// ─── SCREEN: INBOX / DOCUMENTS ────────────────────────────────────────────
const ScreenInbox = ({ onNav }) => {
  const [selected, setSelected] = React.useState(1);
  const [activeFilter, setActiveFilter] = React.useState("All");
  const docs = [
    {id:1,name:"Annual Physical Exam 2025",student:"Marcus T.",school:"Lincoln High",ts:"Apr 28, 2026 · 9:41 AM",status:"pending",size:"2.4 MB",hasPsych:false,uploader:"J. Carter, RN",unread:true},
    {id:2,name:"42 CFR Part 2 Disclosure Auth",student:"Devon C.",school:"Lincoln High",ts:"Apr 27, 2026 · 2:15 PM",status:"pending",size:"340 KB",hasPsych:true,uploader:"D. Carter (Parent)",unread:true},
    {id:3,name:"Asthma Action Plan 2026",student:"Linh N.",school:"Westview Middle",ts:"Apr 26, 2026 · 11:02 AM",status:"reviewed",size:"840 KB",hasPsych:false,uploader:"K. Reyes, RN",unread:false},
    {id:4,name:"IEP Accommodation Update",student:"Priya S.",school:"Ridgeline Middle",ts:"Apr 24, 2026 · 8:55 AM",status:"pending",size:"1.1 MB",hasPsych:false,uploader:"School Admin",unread:true},
    {id:5,name:"Vision Screening Report",student:"Aaliyah M.",school:"Westview Middle",ts:"Apr 22, 2026 · 3:30 PM",status:"reviewed",size:"580 KB",hasPsych:false,uploader:"P. Singh, RN",unread:false},
  ];
  const filtered = docs.filter(d=>activeFilter==="All"||(activeFilter==="Unread"&&d.unread)||(activeFilter==="Pending"&&d.status==="pending"));
  const doc = docs.find(d=>d.id===selected);
  return (
    <div className="t-splitpane" style={{display:"flex",gap:0,border:`0.5px solid ${T.border}`,borderRadius:8,overflow:"hidden",height:"calc(100vh - 130px)"}}>
      {/* LIST */}
      <div style={{width:300,minWidth:300,borderRight:`0.5px solid ${T.border}`,display:"flex",flexDirection:"column",background:"#FAFBFC"}}>
        <div style={{padding:"10px 12px",borderBottom:`0.5px solid ${T.border}`}}>
          <div style={{display:"flex",gap:4}}>
            {["All","Unread","Pending"].map(f=>(
              <button key={f} onClick={()=>setActiveFilter(f)} style={{fontSize:11,padding:"3px 10px",borderRadius:5,background:activeFilter===f?T.teal:"#fff",color:activeFilter===f?"#fff":T.textSecondary,border:`0.5px solid ${activeFilter===f?T.teal:T.border}`,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>{f}</button>
            ))}
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto"}}>
          {filtered.map(d=>(
            <div key={d.id} onClick={()=>setSelected(d.id)} style={{
              padding:"11px 14px",cursor:"pointer",
              borderBottom:`0.5px solid ${T.border}`,
              borderLeft:`2.5px solid ${selected===d.id?T.teal:"transparent"}`,
              background:selected===d.id?"#EAF1FA":d.unread?"#fff":"#FAFBFC",
              transition:"background 0.1s",
            }}>
              <div style={{display:"flex",alignItems:"flex-start",gap:8}}>
                <div style={{width:28,height:34,background:T.redLight,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:700,color:T.red,flexShrink:0}}>PDF</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                    {d.unread&&<div style={{width:6,height:6,borderRadius:"50%",background:T.blue,flexShrink:0}}></div>}
                    <div style={{fontSize:12,fontWeight:d.unread?600:500,color:T.textPrimary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.name}</div>
                  </div>
                  <div style={{fontSize:11,color:T.textSecondary}}>{d.student} · {d.school}</div>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginTop:3}}>
                    <span style={{fontSize:10,color:T.textMuted}}>{d.ts.split("·")[0].trim()}</span>
                    {d.hasPsych&&<PsychBadge/>}
                    <StatusPill status={d.status}/>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* DETAIL */}
      {doc&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",background:T.cardBg}}>
          <div style={{padding:"14px 20px",borderBottom:`0.5px solid ${T.border}`,flexShrink:0}}>
            <div style={{fontSize:15,fontWeight:600,color:T.textPrimary,marginBottom:4}}>{doc.name}</div>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <span style={{fontSize:11,color:T.textMuted}}>PDF · {doc.size}</span>
              {doc.hasPsych&&<PsychBadge/>}
              <StatusPill status={doc.status}/>
            </div>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"16px 20px"}}>
            {doc.hasPsych&&<div style={{marginBottom:14}}><Callout color="amber">This document contains psychiatric information protected under 42 CFR Part 2. Verify recipient authorization before sharing.</Callout></div>}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0,border:`0.5px solid ${T.border}`,borderRadius:6,overflow:"hidden",marginBottom:16}}>
              {[["Student",doc.student],["School",doc.school],["Uploaded by",doc.uploader],["Received",doc.ts],["File size",doc.size]].map(([l,v],i,arr)=>(
                <div key={i} style={{padding:"10px 14px",borderBottom:i<arr.length-2?`0.5px solid ${T.border}`:"none",borderRight:i%2===0?`0.5px solid ${T.border}`:"none",gridColumn:i===arr.length-1&&arr.length%2!==0?"1/span 2":"auto"}}>
                  <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:3}}>{l}</div>
                  <div style={{fontSize:13,color:T.textPrimary}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{background:"#F8FAFC",border:`0.5px solid ${T.border}`,borderRadius:6,height:200,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
              <div style={{width:40,height:48,background:T.redLight,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:T.red}}>PDF</div>
              <div style={{fontSize:12,color:T.textMuted}}>Document preview — demo mode</div>
            </div>
          </div>
          <div style={{padding:"12px 20px",borderTop:`0.5px solid ${T.border}`,display:"flex",gap:8,background:"#FAFBFC",flexShrink:0}}>
            <Btn variant="primary" style={{fontSize:12}}>Mark reviewed</Btn>
            <Btn variant="outline" style={{fontSize:12}}><Icon name="transfer" size={12} color={T.textSecondary}/>Forward</Btn>
            <Btn variant="outline" style={{fontSize:12}}><Icon name="download" size={12} color={T.textSecondary}/>Download</Btn>
            <Btn variant="ghost" style={{marginLeft:"auto",fontSize:12}}>Archive</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── SCREEN: STUDENT RECORDS LIST ────────────────────────────────────────
const ScreenStudentRecords = ({ onViewStudent }) => {
  const [search, setSearch] = React.useState("");
  const allStudents = [
    {id:"st1",name:"Marcus Thompson",initials:"MT",grade:"Grade 9",school:"Lincoln High School",id_num:"#4421",hasPsych:true,lastSession:"Apr 28",status:"active"},
    {id:"st2",name:"Linh Nguyen",initials:"LN",grade:"Grade 8",school:"Westview Middle School",id_num:"#3887",hasPsych:false,lastSession:"Apr 28",status:"active"},
    {id:"st3",name:"Devon Carter",initials:"DC",grade:"Grade 10",school:"Lincoln High School",id_num:"#4512",hasPsych:true,lastSession:"Apr 21",status:"active"},
    {id:"st4",name:"Yemi Adebayo",initials:"YA",grade:"Grade 4",school:"Eastwood Elementary",id_num:"#2201",hasPsych:false,lastSession:"Apr 14",status:"active"},
    {id:"st5",name:"Priya Singh",initials:"PS",grade:"Grade 7",school:"Ridgeline Middle",id_num:"#3312",hasPsych:false,lastSession:"Apr 7",status:"active"},
    {id:"st6",name:"Theo Vasquez",initials:"TV",grade:"Grade 8",school:"Westview Middle School",id_num:"#3944",hasPsych:false,lastSession:"Apr 28",status:"active"},
    {id:"st7",name:"Jordan Kim",initials:"JK",grade:"Grade 11",school:"Lincoln High School",id_num:"#5502",hasPsych:false,lastSession:"Apr 21",status:"active"},
    {id:"st8",name:"Sofia Reyes",initials:"SR",grade:"Grade 3",school:"Eastwood Elementary",id_num:"#2108",hasPsych:false,lastSession:"Apr 14",status:"active"},
    {id:"st9",name:"Akansha Thomas",initials:"AT",grade:"Grade 10",school:"Lincoln High School",id_num:"#4678",hasPsych:true,lastSession:"May 4",status:"active"},
  ];
  const q = search.toLowerCase();
  const filtered = q ? allStudents.filter(s=>s.name.toLowerCase().includes(q)||s.id_num.includes(q)||s.school.toLowerCase().includes(q)) : allStudents;
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"flex",gap:10,alignItems:"center"}}>
        <div style={{position:"relative",flex:1,maxWidth:320}}>
          <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}><Icon name="search" size={13} color={T.textMuted}/></span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search students, ID, school..."
            style={{width:"100%",padding:"7px 10px 7px 32px",border:`0.5px solid ${T.border}`,borderRadius:6,fontSize:13,color:T.textPrimary,fontFamily:"Inter,sans-serif",outline:"none",background:"#fff"}}
          />
        </div>
        <span style={{fontSize:12,color:T.textMuted}}>{filtered.length} students</span>
      </div>
      <Card noPad>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{background:"#F8FAFB"}}>
              {["Student","Grade","School","ID","Psychiatric record","Last session","Status",""].map(h=>(
                <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"10px 16px",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`0.5px solid ${T.border}`,whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s,i)=>(
              <tr key={s.id} onClick={()=>onViewStudent(s.id)} style={{cursor:"pointer",borderBottom:`0.5px solid ${T.border}`,transition:"filter 0.1s"}}
                onMouseEnter={e=>e.currentTarget.style.background="#F8FAFB"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <td style={{padding:"11px 16px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:28,height:28,borderRadius:"50%",background:T.teal,color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.initials}</div>
                    <span style={{fontSize:13,fontWeight:500,color:T.textPrimary}}>{s.name}</span>
                  </div>
                </td>
                <td style={{padding:"11px 16px",fontSize:12,color:T.textSecondary}}>{s.grade}</td>
                <td style={{padding:"11px 16px",fontSize:12,color:T.textSecondary}}>{s.school}</td>
                <td style={{padding:"11px 16px",fontSize:12,color:T.textMuted}}>{s.id_num}</td>
                <td style={{padding:"11px 16px"}}>{s.hasPsych?<PsychBadge/>:<span style={{fontSize:11,color:T.textMuted}}>—</span>}</td>
                <td style={{padding:"11px 16px",fontSize:12,color:T.textSecondary}}>{s.lastSession}</td>
                <td style={{padding:"11px 16px"}}><StatusPill status={s.status}/></td>
                <td style={{padding:"11px 16px"}}>
                  <button onClick={e=>{e.stopPropagation();onViewStudent(s.id);}} style={{fontSize:11,padding:"3px 10px",borderRadius:4,border:`0.5px solid ${T.border}`,background:"#fff",cursor:"pointer",color:T.teal,fontFamily:"Inter,sans-serif",fontWeight:500}}>View profile</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── SCREEN: ATTENDANCE FLAGS ─────────────────────────────────────────────
const ScreenAttendanceFlags = ({ onViewStudent }) => {
  const [dateRange, setDateRange] = React.useState("30");
  const sorted = [...ATTENDANCE_FLAGS].sort((a,b)=>(a.patternType==="red"?0:1)-(b.patternType==="red"?0:1));
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div className="t-toolbar-header" style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:160,fontSize:18,fontWeight:600,color:T.textPrimary,fontFamily:"'DM Sans','Inter',sans-serif",letterSpacing:"-0.2px"}}>Attendance Flags</div>
        <div className="t-period-group" style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
          <span style={{fontSize:12,color:T.textSecondary}}>Period:</span>
          {["7","30","90"].map(d=>(
            <button key={d} onClick={()=>setDateRange(d)} style={{fontSize:12,padding:"6px 14px",borderRadius:6,background:dateRange===d?T.teal:"#fff",color:dateRange===d?"#fff":T.textSecondary,border:`0.5px solid ${dateRange===d?T.teal:T.border}`,cursor:"pointer",fontFamily:"Inter,sans-serif",whiteSpace:"nowrap"}}>Last {d}d</button>
          ))}
        </div>
      </div>
      <div className="t-stat-grid-3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {[{label:"Students with flags",value:"8",accent:null},{label:"No-shows this week",value:"4",accent:T.red},{label:"Left early 2+ times",value:"3",accent:T.amber}].map((s,i)=>(
          <div key={i} style={{background:s.accent===T.red?T.redLight:s.accent===T.amber?T.amberLight:T.cardBg,border:`0.5px solid ${s.accent===T.red?"#FECACA":s.accent===T.amber?"#FDE68A":T.border}`,borderRadius:8,padding:"16px 18px"}}>
            <div style={{fontSize:11,color:T.textSecondary,fontWeight:500,marginBottom:8}}>{s.label}</div>
            <div style={{fontSize:28,fontWeight:500,color:s.accent||T.textPrimary,lineHeight:1}}>{s.value}</div>
          </div>
        ))}
      </div>
      <Card noPad>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{background:"#F8FAFB"}}>
              {["Student","School","Pattern","Sessions flagged","Last session","Trend","Actions"].map(h=>(
                <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"10px 16px",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`0.5px solid ${T.border}`,whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((f,i)=>(
              <tr key={i} style={{background:f.patternType==="red"?"#FFF8F8":"transparent",cursor:"pointer",borderBottom:`0.5px solid ${T.border}`,transition:"filter 0.1s"}}
                onClick={()=>onViewStudent(f.studentId)}
                onMouseEnter={e=>e.currentTarget.style.filter="brightness(0.97)"}
                onMouseLeave={e=>e.currentTarget.style.filter="none"}>
                <td style={{padding:"12px 16px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:T.teal,color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{f.student.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
                    <span style={{fontSize:13,color:T.textPrimary,fontWeight:500}}>{f.student}</span>
                  </div>
                </td>
                <td style={{padding:"12px 16px",fontSize:12,color:T.textSecondary}}>{f.school}</td>
                <td style={{padding:"12px 16px"}}><span style={{fontSize:11,fontWeight:500,padding:"2px 8px",borderRadius:4,background:f.patternType==="red"?T.redLight:T.amberLight,color:f.patternType==="red"?"#991B1B":"#92400E"}}>{f.pattern}</span></td>
                <td style={{padding:"12px 16px",fontSize:13,color:T.textPrimary,fontWeight:500}}>{f.sessions}</td>
                <td style={{padding:"12px 16px",fontSize:12,color:T.textSecondary}}>{f.last}</td>
                <td style={{padding:"12px 16px"}}><div style={{display:"flex",gap:5,alignItems:"center"}}>{f.trend.map((d,j)=><AttendanceDot key={j} state={d} size={8}/>)}</div></td>
                <td style={{padding:"12px 16px"}}><div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}>
                  <button onClick={()=>onViewStudent(f.studentId)} style={{fontSize:11,padding:"3px 9px",borderRadius:4,border:`0.5px solid ${T.border}`,background:"#fff",cursor:"pointer",color:T.textSecondary,fontFamily:"Inter,sans-serif"}}>View record</button>
                  <button style={{fontSize:11,padding:"3px 9px",borderRadius:4,border:`0.5px solid ${T.border}`,background:"#fff",cursor:"pointer",color:T.textSecondary,fontFamily:"Inter,sans-serif"}}>Follow-up</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── TRANSFER MODAL ───────────────────────────────────────────────────────
const TransferModal = ({ onClose }) => {
  const [checked, setChecked] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const hasPsych = true;
  if (confirmed) return (
    <div className="t-modal-overlay" style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.5)",backdropFilter:"blur(2px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:16}} onClick={onClose}>
      <div className="t-modal-panel" style={{background:T.cardBg,borderRadius:12,width:440,maxWidth:"100%",padding:"36px 32px",textAlign:"center",border:`0.5px solid ${T.border}`,boxShadow:"0 20px 60px rgba(0,0,0,0.15)"}} onClick={e=>e.stopPropagation()}>
        <div style={{width:48,height:48,borderRadius:"50%",background:T.greenLight,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Icon name="check" size={22} color={T.green}/></div>
        <div style={{fontSize:16,fontWeight:600,color:T.textPrimary,marginBottom:6}}>Transfer Authorized</div>
        <div style={{fontSize:13,color:T.textSecondary,marginBottom:20,lineHeight:1.6}}>Annual Physical Exam 2025 has been authorized for transfer to Dr. Rivera at CareHub Clinic. This action has been logged.</div>
        <Btn variant="primary" onClick={onClose}>Done</Btn>
      </div>
    </div>
  );
  return (
    <div className="t-modal-overlay" style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.5)",backdropFilter:"blur(2px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={onClose}>
      <div className="t-modal-panel" style={{background:T.cardBg,borderRadius:12,width:480,maxWidth:"100%",border:`0.5px solid ${T.border}`,boxShadow:"0 20px 60px rgba(0,0,0,0.15)",overflow:"hidden"}} onClick={e=>e.stopPropagation()}>
        <div className="t-modal-grabber"></div>
        <div style={{padding:"16px 22px",borderBottom:`0.5px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:16,fontWeight:500,color:T.textPrimary}}>Approve transfer request</div>
            <div style={{fontSize:12,color:T.textSecondary,marginTop:2}}>Review before authorizing PHI transfer</div>
          </div>
          <button onClick={onClose} style={{width:28,height:28,borderRadius:6,border:`0.5px solid ${T.border}`,background:"#F9FAFB",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="close" size={12} color={T.textSecondary}/></button>
        </div>
        <div style={{padding:"18px 22px"}}>
          <div style={{background:"#F9FAFB",border:`0.5px solid ${T.border}`,borderRadius:6,padding:"4px 0",marginBottom:14}}>
            {[["Student","Marcus T. · Grade 9 · ID #4421"],["Document","Annual Physical Exam 2025 (PDF · 2.4 MB)"],["Contains",null],["From","Lincoln High School · Nurse Sophia Nguyen"],["To","CareHub Clinic · Dr. Rivera, MD"],["Requested","April 30, 2026 at 2:14 PM"]].map(([l,v],i,arr)=>(
              <div key={l} style={{display:"flex",alignItems:"center",padding:"9px 14px",borderBottom:i<arr.length-1?`0.5px solid #F1F5F9`:"none",gap:10}}>
                <span style={{fontSize:12,color:T.textMuted,width:80,flexShrink:0}}>{l}</span>
                {l==="Contains"?<PsychBadge/>:<span style={{fontSize:13,color:T.textPrimary,fontWeight:500}}>{v}</span>}
              </div>
            ))}
          </div>
          {hasPsych&&(
            <div style={{background:T.amberLight,border:`0.5px solid #FDE68A`,borderRadius:6,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"flex-start",gap:10}}>
              <Icon name="alert" size={13} color={T.amber}/>
              <div style={{fontSize:12,color:"#78350F",lineHeight:1.6}}><strong>42 CFR Part 2 notice:</strong> This document contains psychiatric information. The receiving provider must have specific written consent to receive this record.</div>
            </div>
          )}
          <div style={{background:"#FFFBEB",border:`0.5px solid #FDE68A`,borderRadius:6,padding:"12px 14px",display:"flex",alignItems:"flex-start",gap:10}}>
            <input type="checkbox" id="hipaa-check" checked={checked} onChange={e=>setChecked(e.target.checked)} style={{width:18,height:18,marginTop:1,accentColor:T.teal,cursor:"pointer",flexShrink:0}}/>
            <label htmlFor="hipaa-check" style={{fontSize:12,color:"#78350F",lineHeight:1.6,cursor:"pointer"}}>I confirm this transfer is authorized under FERPA/HIPAA (and 42 CFR Part 2 if applicable) and the receiving provider is verified.</label>
          </div>
        </div>
        <div style={{padding:"14px 22px",borderTop:`0.5px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"flex-end",gap:10}}>
          <button onClick={onClose} style={{fontSize:13,color:T.textSecondary,background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif"}}>Cancel</button>
          <Btn variant="primary" disabled={!checked} onClick={()=>setConfirmed(true)} style={{opacity:checked?1:0.4}}>Confirm transfer</Btn>
        </div>
      </div>
    </div>
  );
};

const PlaceholderScreen = ({ title }) => (
  <Card style={{padding:"40px 24px",textAlign:"center"}}>
    <div style={{fontSize:13,color:T.textMuted,marginBottom:6}}>{title}</div>
    <div style={{fontSize:11,color:T.textMuted}}>Full content available in production</div>
  </Card>
);

Object.assign(window, {
  ScreenStudentProfile, ScreenAttendanceFlags, TransferModal, PlaceholderScreen,
  ScreenStudentRecords, ScreenConsentForms, ScreenInbox, PasskeyGate,
  DocumentsTab, NotesTab,
});
