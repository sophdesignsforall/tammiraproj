// ─── SCREEN 1: DASHBOARD ─────────────────────────────────────────────────

const ScreenDashboard = ({ onNav, onViewSession, onViewStudent }) => {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

      {/* URGENT TRIAGE BAR */}
      <div style={{
        background: T.redLight, border:`0.5px solid #FECACA`,
        borderRadius:8, padding:"10px 16px",
        display:"flex", alignItems:"center", gap:6, flexWrap:"wrap",
      }}>
        <Icon name="alert" size={14} color={T.red} />
        <span style={{fontSize:12, fontWeight:600, color:"#991B1B", marginRight:4}}>Action required:</span>
        {[
          { text:"3 sessions missing documentation", page:"session-log" },
          { text:"2 attendance flags", page:"attendance-flags" },
          { text:"1 transfer request pending approval", page:"transfer-requests" },
        ].map((item, i, arr) => (
          <React.Fragment key={i}>
            <span onClick={() => onNav(item.page)} style={{
              fontSize:12, color:"#991B1B", fontWeight:500, cursor:"pointer",
              textDecoration:"underline", textDecorationColor:"#FECACA",
            }}>{item.text}</span>
            {i < arr.length - 1 && <span style={{color:"#FECACA", fontSize:12}}>·</span>}
          </React.Fragment>
        ))}
      </div>

      {/* STAT ROW — all clickable */}
      <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12}}>
        {[
          { label:"Sessions today",              value:"6",  sub:"2 upcoming",      accent:null,    page:"session-log" },
          { label:"Attendance flags",            value:"2",  sub:"Requires review", accent:T.amber, page:"attendance-flags" },
          { label:"Documents unreviewed",        value:"4",  sub:"In inbox",        accent:null,    page:"inbox" },
          { label:"Students with medication due",value:"3",  sub:"Check-in needed", accent:T.amber, page:"medications-due" },
        ].map((s,i) => (
          <div key={i} onClick={() => onNav(s.page)} style={{
            background: s.accent ? (s.accent===T.amber ? T.amberLight : T.redLight) : T.cardBg,
            border:`0.5px solid ${s.accent ? (s.accent===T.amber ? "#FDE68A" : "#FECACA") : T.border}`,
            borderRadius:8, padding:"16px 18px", cursor:"pointer", transition:"filter 0.12s",
          }}
          onMouseEnter={e=>e.currentTarget.style.filter="brightness(0.97)"}
          onMouseLeave={e=>e.currentTarget.style.filter="none"}>
            <div style={{fontSize:11, color:s.accent?(s.accent===T.amber?"#92400E":"#991B1B"):T.textSecondary, fontWeight:500, marginBottom:8}}>{s.label}</div>
            <div style={{fontSize:28, fontWeight:500, color:s.accent||T.textPrimary, lineHeight:1}}>{s.value}</div>
            <div style={{fontSize:12, color:s.accent?(s.accent===T.amber?"#B45309":"#DC2626"):T.textMuted, marginTop:5}}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* TWO-COL */}
      <div style={{display:"grid", gridTemplateColumns:"55fr 45fr", gap:12, alignItems:"start"}}>
        <Card>
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14}}>
            <SectionLabel>My Schedule — Today, May 4</SectionLabel>
            <button onClick={() => onNav("schedule")} style={{fontSize:11,color:T.teal,background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif"}}>Add session +</button>
          </div>
          <div style={{display:"flex", flexDirection:"column"}}>
            {TODAY_SESSIONS.map((s, i) => (
              <div key={i} onClick={() => onViewSession(s)} style={{
                display:"flex", alignItems:"center", gap:12, padding:"9px 8px",
                borderBottom: i<TODAY_SESSIONS.length-1 ? `0.5px solid ${T.border}` : "none",
                cursor:"pointer", borderRadius:5, transition:"background 0.1s",
              }}
              onMouseEnter={e=>e.currentTarget.style.background="#F8FAFB"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{width:58, fontSize:11, color:T.textMuted, flexShrink:0}}>{s.time}</div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:13, color:T.textPrimary, fontWeight:500, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}}>{s.student}</div>
                  <div style={{fontSize:11, color:T.textMuted, marginTop:1}}>{s.module}</div>
                </div>
                <TypePill label={s.type} color={s.type==="Group"?T.blue:T.slate} />
                <StatusPill status={s.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14}}>
            <SectionLabel>Action Queue</SectionLabel>
            <button onClick={() => onNav("alerts")} style={{fontSize:11,color:T.teal,background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif"}}>View all</button>
          </div>
          <div style={{display:"flex", flexDirection:"column"}}>
            {ACTION_QUEUE.map((a, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"flex-start", gap:12,
                padding:"10px 0 10px 12px",
                borderLeft:`3px solid ${a.color}`,
                borderBottom: i<ACTION_QUEUE.length-1 ? `0.5px solid ${T.border}` : "none",
              }}>
                <div style={{flex:1}}>
                  <div style={{fontSize:12.5, color:T.textPrimary, lineHeight:1.45}}>{a.label}</div>
                </div>
                <button onClick={() => onNav(a.page)} style={{
                  fontSize:11, fontWeight:500, color:T.textSecondary,
                  background:"#fff", border:`0.5px solid ${T.border}`,
                  borderRadius:4, padding:"3px 9px", cursor:"pointer",
                  fontFamily:"Inter,sans-serif", whiteSpace:"nowrap", flexShrink:0,
                }}>{a.cta}</button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* HIPAA NOTICE */}
      <div style={{background:"#F8FAFC",border:`0.5px solid ${T.border}`,borderRadius:6,padding:"8px 14px",display:"flex",alignItems:"center",gap:8,fontSize:11,color:T.textMuted}}>
        <Icon name="shield" size={12} color={T.textMuted} />
        This dashboard displays PHI including psychiatric data protected under 42 CFR Part 2 and HIPAA §164.312. Access is logged.
      </div>
    </div>
  );
};

// ─── PASSKEY GATE ─────────────────────────────────────────────────────────
const PasskeyGate = ({ label, onUnlock }) => {
  const [pin, setPin] = React.useState("");
  const [error, setError] = React.useState(false);
  const [shake, setShake] = React.useState(false);
  const inputRef = React.useRef(null);
  React.useEffect(() => { inputRef.current && inputRef.current.focus(); }, []);

  const handleSubmit = () => {
    if (pin === "1234") { onUnlock(); }
    else {
      setError(true); setShake(true); setPin("");
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div style={{
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:"48px 24px", gap:20,
      background: T.purpleLight, borderRadius:8, border:`1px solid #DDD6FE`,
    }}>
      <div style={{
        width:52, height:52, borderRadius:"50%",
        background:"#EDE9FE", border:`2px solid #DDD6FE`,
        display:"flex", alignItems:"center", justifyContent:"center",
      }}>
        <Icon name="lock" size={22} color={T.purple} />
      </div>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:15, fontWeight:600, color:T.purple, marginBottom:6}}>{label}</div>
        <div style={{fontSize:12, color:"#5B21B6", maxWidth:320, lineHeight:1.6}}>
          This section requires additional authentication.<br/>
          Access is restricted and fully logged per 42 CFR Part 2.
        </div>
      </div>
      <div style={{
        display:"flex", flexDirection:"column", alignItems:"center", gap:10,
        animation: shake ? "shakeInput 0.4s ease" : "none",
      }}>
        <input
          ref={inputRef}
          type="password"
          value={pin}
          onChange={e => setPin(e.target.value.slice(0,6))}
          onKeyDown={e => e.key==="Enter" && handleSubmit()}
          placeholder="Enter passkey"
          maxLength={6}
          style={{
            width:200, padding:"10px 14px", textAlign:"center",
            border:`1.5px solid ${error ? T.red : "#DDD6FE"}`,
            borderRadius:8, fontSize:20, letterSpacing:8,
            fontFamily:"Inter,sans-serif", outline:"none",
            background:"#fff", color:T.textPrimary,
            transition:"border-color 0.15s",
          }}
        />
        {error && <div style={{fontSize:12, color:T.red, fontWeight:500}}>Incorrect passkey. Try again.</div>}
        <button onClick={handleSubmit} style={{
          padding:"9px 28px", borderRadius:6, background:T.purple,
          color:"#fff", fontSize:13, fontWeight:500, border:"none",
          cursor:"pointer", fontFamily:"Inter,sans-serif",
        }}>Unlock</button>
        <div style={{fontSize:11, color:"#7C3AED", opacity:0.7}}>Demo passkey: 1234</div>
      </div>
      <style>{`@keyframes shakeInput{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}`}</style>
    </div>
  );
};

// ─── SCREEN 2: SESSION DETAIL ──────────────────────────────────────────────
const ScreenSessionDetail = ({ session, onBack, onViewStudent, role }) => {
  const [activeTab, setActiveTab] = React.useState("notes");
  const [notes, setNotes] = React.useState("");
  const [noteSaved, setNoteSaved] = React.useState(false);
  const [markedComplete, setMarkedComplete] = React.useState(false);
  const [flagged, setFlagged] = React.useState(false);

  const handleSave = () => { setNoteSaved(true); setTimeout(()=>setNoteSaved(false),2000); };

  const isBilling = role==="billing"||role==="admin";
  const actualDuration = 9, plannedDuration = 15;
  const durationRatio = actualDuration/plannedDuration;
  const hasNotes = notes.trim().length > 0;

  return (
    <div style={{display:"flex", flexDirection:"column", gap:14}}>
      <div>
        <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:T.textSecondary,fontSize:12,fontFamily:"Inter,sans-serif",padding:"0 0 8px 0"}}>
          <Icon name="arrowBack" size={13} color={T.textSecondary} /> Session log
        </button>
        <div style={{fontSize:18, fontWeight:500, color:T.textPrimary, marginBottom:8}}>
          {session?.module || "1.1: Who Am I? (Self-Identity)"}
        </div>
        <div style={{display:"flex", alignItems:"center", gap:8, flexWrap:"wrap"}}>
          <TypePill label="Private Group" color={T.blue} />
          <TypePill label="Family" color={T.slate} />
          <TypePill label="Ages 10–12" color={T.slate} />
          <span style={{fontSize:12, color:T.textSecondary}}>Mon Mar 9, 2026 · 3:05 PM</span>
          <span style={{fontSize:11,fontWeight:500,padding:"2px 8px",borderRadius:4,background:durationRatio<0.8?T.amberLight:T.tealLight,color:durationRatio<0.8?"#92400E":"#1E4A8C"}}>9 min actual</span>
          {markedComplete && <StatusPill status="complete" />}
          {flagged && <span style={{fontSize:11,fontWeight:500,padding:"2px 8px",borderRadius:4,background:T.amberLight,color:"#92400E"}}>⚑ Flagged for review</span>}
        </div>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
        {/* Timeline */}
        <Card>
          <SectionLabel>Session Timeline</SectionLabel>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:0}}>
            {[
              ["Scheduled","Mon Mar 9, 2026 · 3:05 PM",true],
              ["Actual start","3:00 PM",false],
              ["Actual end","3:09 PM",false],
              ["Planned duration","15 min",false],
              ["Actual duration","9 min",false],
            ].map(([l,v,full],i) => (
              <div key={i} style={{padding:"10px 0",borderBottom:i<4?`0.5px solid ${T.border}`:"none",gridColumn:full?"1/span 2":"auto"}}>
                <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:3}}>{l}</div>
                <div style={{fontSize:13,color:T.textPrimary,fontWeight:l==="Actual duration"?600:400}}>{v}</div>
              </div>
            ))}
          </div>
          {durationRatio < 0.8 && (
            <div style={{marginTop:12}}><Callout color="amber">Session ended {Math.round((1-durationRatio)*100)}% early — add a clinical note explaining the early close.</Callout></div>
          )}
        </Card>

        {/* Attendance */}
        <Card>
          <SectionLabel>Attendance</SectionLabel>
          <div style={{background:T.slateLight,borderRadius:6,padding:"10px 12px",marginBottom:12,border:`0.5px solid ${T.border}`}}>
            <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>Provider</div>
            <div style={{display:"flex",flexDirection:"column",gap:4}}>
              {[["Admin nurse","Taylor Chesney","@drtaylorchesney"],["Co-admin","Linh Nguyen","@linhnguyen"]].map(([r,n,h])=>(
                <div key={r} style={{display:"flex",gap:8,alignItems:"baseline"}}>
                  <span style={{fontSize:11,color:T.textMuted,width:72,flexShrink:0}}>{r}</span>
                  <span style={{fontSize:12,color:T.textPrimary,fontWeight:500}}>{n}</span>
                  <span style={{fontSize:11,color:T.textMuted}}>{h}</span>
                </div>
              ))}
              <div style={{display:"flex",gap:16,marginTop:4}}>
                {[["Join","3:00 PM"],["Leave","3:09 PM"],["Duration","9 min"]].map(([l,v])=>(
                  <div key={l}><div style={{fontSize:10,color:T.textMuted}}>{l}</div><div style={{fontSize:12,color:T.textPrimary,fontWeight:500}}>{v}</div></div>
                ))}
              </div>
            </div>
          </div>
          <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>Students</div>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Name","Join","Leave","Duration","Status"].map(h=>(
              <th key={h} style={{fontSize:10,fontWeight:600,color:T.textMuted,textAlign:"left",padding:"4px 0",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`0.5px solid ${T.border}`}}>{h}</th>
            ))}</tr></thead>
            <tbody>
              {[{name:"Linh Nguyen",join:"3:00 PM",leave:"3:08 PM",dur:"8 min",status:"attended"},{name:"Marcus T.",join:"3:01 PM",leave:"3:07 PM",dur:"6 min",status:"left-early"}].map((r,i)=>(
                <tr key={i} style={{background:r.status==="no-show"?T.redLight:r.status==="left-early"?T.amberLight+"80":"transparent"}}>
                  <td style={{fontSize:12,color:T.textPrimary,fontWeight:500,padding:"8px 0"}}>{r.name}</td>
                  <td style={{fontSize:11,color:T.textSecondary,padding:"8px 0"}}>{r.join}</td>
                  <td style={{fontSize:11,color:T.textSecondary,padding:"8px 0"}}>{r.leave}</td>
                  <td style={{fontSize:11,color:T.textSecondary,padding:"8px 0"}}>{r.dur}</td>
                  <td style={{padding:"8px 0"}}><StatusPill status={r.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{marginTop:10}}><Callout color="amber">Student left 1 min before session end — note if clinically relevant.</Callout></div>
        </Card>

        {/* Notes & Transcript */}
        <Card style={{gridColumn:"1/span 2"}}>
          <SectionLabel>Session Notes & Transcript</SectionLabel>
          <div style={{display:"flex",gap:0,borderBottom:`0.5px solid ${T.border}`,marginBottom:16}}>
            {["notes","transcript"].map(tab=>(
              <button key={tab} onClick={()=>setActiveTab(tab)} style={{
                padding:"8px 16px",fontSize:13,fontWeight:activeTab===tab?500:400,
                color:activeTab===tab?T.textPrimary:T.textSecondary,
                borderBottom:activeTab===tab?`2px solid ${T.teal}`:"2px solid transparent",
                background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif",
              }}>{tab==="notes"?"Notes":"Transcript"}</button>
            ))}
          </div>
          {activeTab==="notes" ? (
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {!hasNotes && <Callout color="red">Documentation incomplete — required for billing and clinical record.</Callout>}
              {hasNotes && noteSaved && <Callout color="teal">Notes saved successfully.</Callout>}
              <textarea value={notes} onChange={e=>setNotes(e.target.value)}
                placeholder="Add clinical notes for this session..."
                style={{width:"100%",minHeight:120,padding:"12px 14px",border:`0.5px solid ${T.border}`,borderRadius:6,fontSize:13,color:T.textPrimary,fontFamily:"Inter,sans-serif",resize:"vertical",outline:"none",background:"#FAFCFF",lineHeight:1.6}}
              />
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <Btn variant="primary" onClick={handleSave}>{noteSaved?<><Icon name="check" size={13} color="#fff"/>Saved</>:"Save notes"}</Btn>
                <span style={{fontSize:11,color:T.textMuted}}>{noteSaved?"Saved just now":"Last saved: not yet saved"}</span>
              </div>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"32px 0",gap:10}}>
              <div style={{fontSize:13,color:T.textMuted}}>No transcript available for this session</div>
              <Btn variant="outline">Upload transcript</Btn>
            </div>
          )}
        </Card>

        {/* Billing */}
        {isBilling ? (
          <Card style={{gridColumn:"1/span 2",borderLeft:`3px solid ${T.purple}`}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
              <SectionLabel>Billing Information</SectionLabel>
              <PsychBadge/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
              {[["Billable code","H2027"],["POS","10"],["Unit of time","15 min"],["Total units","1"],["Actual duration","9 min"],["Billable amount","$8.04"],["Fee schedule rate","$8.04"],["Status","Pending submission"]].map(([l,v],i)=>(
                <div key={i}>
                  <div style={{fontSize:10,color:T.textMuted,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:3}}>{l}</div>
                  <div style={{fontSize:13,color:T.textPrimary,fontWeight:l==="Billable amount"||l==="Status"?600:400}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{marginTop:14,paddingTop:12,borderTop:`0.5px solid ${T.border}`}}>
              <div style={{fontSize:11,color:T.textMuted}}>Modifiers: <span style={{color:T.textPrimary,fontWeight:500}}>U4, HQ, 95</span></div>
            </div>
          </Card>
        ) : (
          <Card style={{gridColumn:"1/span 2",background:T.slateLight}}>
            <div style={{fontSize:13,color:T.textMuted}}><strong style={{color:T.textSecondary}}>Billing information</strong> — contact your billing coordinator to view billing data for this session.</div>
          </Card>
        )}
      </div>

      {/* STICKY BOTTOM BAR */}
      <div style={{position:"sticky",bottom:0,background:T.cardBg,borderTop:`0.5px solid ${T.border}`,marginTop:8,padding:"12px 0",display:"flex",alignItems:"center",gap:10}}>
        <Btn variant="primary" onClick={handleSave}>Save notes</Btn>
        <Btn variant="outline" onClick={()=>setMarkedComplete(true)}>{markedComplete?"✓ Complete":"Mark complete"}</Btn>
        <Btn variant="amber" onClick={()=>setFlagged(f=>!f)}>{flagged?"Remove flag":"Flag for review"}</Btn>
        {onViewStudent && <button onClick={()=>onViewStudent("st1")} style={{marginLeft:"auto",fontSize:12,color:T.teal,background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif"}}>View student record →</button>}
      </div>
    </div>
  );
};

Object.assign(window, { ScreenDashboard, ScreenSessionDetail, PasskeyGate });
