import React, { useMemo, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import {
  BarChart3, Camera, Check, ChevronDown, ChevronRight, CircleHelp, Download,
  Eye, FileImage, Grid3X3, Heart, Home, Image, LayoutDashboard, Menu,
  Moon, MoreHorizontal, PlaySquare, Plus, Settings2, Share2, Sun, Users,
  Video, X, Instagram, Sparkles, Edit3, SlidersHorizontal
} from 'lucide-react';

const initial = {
  name: 'Alex Morgan', username: 'alex.morgan', bio: 'Digital creator ✨\\nSharing moments & ideas\\n📍 New York',
  website: 'alexmorgan.example', posts: '248', followers: '128.4K', following: '842',
  verified: true, avatar: '', views: '2,845,210', reach: '684,920', interactions: '92,481',
  netFollowers: '8,240', period: 'Last 30 days', age: ['12','34','38','16'], gender: ['62','36','2'],
  countries: [{name:'United States',value:42},{name:'India',value:18},{name:'United Kingdom',value:12},{name:'Canada',value:9},{name:'Other',value:19}]
};
const tabs = [
  {id:'profile',label:'Profile editor',icon:Edit3},
  {id:'overview',label:'Overview',icon:LayoutDashboard},
  {id:'content',label:'Content',icon:Grid3X3},
  {id:'audience',label:'Audience',icon:Users}
];
const fmt = v => String(v ?? '').trim() || '—';

function Field({label,value,onChange,placeholder,type='text',hint}) {
  return <label className="field"><span>{label}</span><input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/>{hint&&<small>{hint}</small>}</label>;
}
function Metric({label,value,delta='↑ 12.8%',icon:Icon}) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span>{Icon&&<Icon size={16}/>}</div><strong>{fmt(value)}</strong><small className="positive">{delta} <i>vs previous period</i></small></div>;
}
function Bars({values,labels}) {
  return <div className="bars">{values.map((v,i)=><div className="bar-col" key={i}><div className="bar-track"><div className="bar-fill" style={{height:`${Math.max(5,Number(v)||0)}%`}}/></div><small>{labels[i]}</small></div>)}</div>;
}
function Avatar({src,name,size=76}) {
  return <div className="avatar" style={{width:size,height:size}}>{src?<img src={src} alt="Profile"/>:<span>{(name||'A').slice(0,1).toUpperCase()}</span>}</div>;
}
function App(){
  const [data,setData] = useState(()=>({...initial,...JSON.parse(localStorage.getItem('iep-data')||'{}')}));
  const [active,setActive] = useState('profile');
  const [dark,setDark] = useState(()=>localStorage.getItem('iep-theme')==='dark');
  const [showPreview,setShowPreview] = useState(true);
  const [contentType,setContentType] = useState('All');
  const [avatarFile,setAvatarFile] = useState('');
  const previewRef = useRef(null);
  const update = (key,value) => setData(old=>{const next={...old,[key]:value};localStorage.setItem('iep-data',JSON.stringify(next));return next;});
  const toggleTheme = () => setDark(v=>{localStorage.setItem('iep-theme',!v?'dark':'light');return !v;});
  const onAvatar = e => {const f=e.target.files?.[0];if(!f)return;const reader=new FileReader();reader.onload=()=>update('avatar',reader.result);reader.readAsDataURL(f);};
  const exportPreview = async () => {
    if(!previewRef.current)return;
    const canvas=await html2canvas(previewRef.current,{backgroundColor:dark?'#111216':'#fff',scale:2,useCORS:true});
    const a=document.createElement('a');a.download='insight-editor-pro-demo.png';a.href=canvas.toDataURL('image/png');a.click();
  };
  const values = [22,34,29,48,39,62,52,74,68,86,72,95];
  const audienceTotal = useMemo(()=>data.countries.reduce((s,c)=>s+(Number(c.value)||0),0),[data.countries]);
  const title = tabs.find(t=>t.id===active)?.label || 'Profile editor';
  return <div className={dark?'app dark':'app'}>
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Instagram size={19}/></div><div><b>Insight Editor <em>Pro</em></b><small>CREATOR STUDIO</small></div></div>
      <div className="top-actions"><span className="demo-pill"><span/> DEMO WORKSPACE</span><button className="icon-btn" onClick={toggleTheme} title="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button className="profile-chip" onClick={()=>setActive('profile')}><Avatar src={data.avatar} name={data.name} size={29}/><span>My workspace</span><ChevronDown size={14}/></button></div>
    </header>
    <div className="app-layout">
      <aside className="sidebar">
        <div className="workspace-label">WORKSPACE</div>
        {tabs.map(t=><button key={t.id} onClick={()=>setActive(t.id)} className={'nav-item '+(active===t.id?'selected':'')}><t.icon size={17}/><span>{t.label}</span>{active===t.id&&<ChevronRight size={15} className="nav-arrow"/>}</button>)}
        <div className="side-separator"/>
        <div className="workspace-label">PREFERENCES</div>
        <button className="nav-item" onClick={toggleTheme}><Settings2 size={17}/><span>Appearance</span></button>
        <div className="sidebar-bottom"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>All edits are saved automatically in this browser.</p><span className="version">INSIGHT EDITOR PRO · 1.0</span></div>
      </aside>
      <main className="main">
        <div className="page-head"><div><div className="eyebrow">CREATOR TOOLS <span>/</span> {title.toUpperCase()}</div><h1>{title}</h1><p>Customize a sample creator profile and analytics preview.</p></div><div className="head-buttons"><button className="secondary-btn" onClick={()=>setShowPreview(v=>!v)}><Eye size={16}/>{showPreview?'Hide preview':'Show preview'}</button><button className="primary-btn" onClick={exportPreview}><Download size={16}/> Export PNG</button></div></div>
        <div className="notice"><Sparkles size={16}/><span><b>Demo editor:</b> All profile details and metrics below are fictional sample data for mockups and demonstrations. This is not connected to Instagram.</span></div>
        {active==='profile'&&<div className={'work-grid '+(!showPreview?'single':'')}>
          <section className="panel editor-panel">
            <div className="panel-heading"><div><h2>Profile details</h2><p>Changes appear instantly in the preview.</p></div><span className="autosave"><Check size={13}/> Auto-saved</span></div>
            <div className="avatar-edit"><Avatar src={data.avatar} name={data.name} size={72}/><div><b>Profile photo</b><p>Choose an image for your sample profile.</p><label className="upload-btn"><Camera size={14}/> Upload photo<input type="file" accept="image/*" onChange={onAvatar}/></label></div></div>
            <div className="form-grid">
              <Field label="Full name" value={data.name} onChange={v=>update('name',v)}/>
              <Field label="Username" value={data.username} onChange={v=>update('username',v.replace(/^@/,''))} placeholder="username"/>
              <Field label="Posts" value={data.posts} onChange={v=>update('posts',v)} />
              <Field label="Followers" value={data.followers} onChange={v=>update('followers',v)}/>
              <Field label="Following" value={data.following} onChange={v=>update('following',v)}/>
              <Field label="Website" value={data.website} onChange={v=>update('website',v)}/>
            </div>
            <label className="field full-field"><span>Bio</span><textarea rows="3" value={data.bio} onChange={e=>update('bio',e.target.value)}/></label>
            <div className="switch-row"><div><b>Verified badge</b><small>Show a sample verification badge beside the name.</small></div><button className={'switch '+(data.verified?'on':'')} onClick={()=>update('verified',!data.verified)} aria-label="Toggle verified badge"><i/></button></div>
            <div className="panel-footer"><button className="text-btn" onClick={()=>{localStorage.removeItem('iep-data');setData(initial);}}>Reset sample data</button><span>Saved locally on this device</span></div>
          </section>
          {showPreview&&<section className="preview-column"><div className="preview-label"><span>LIVE PREVIEW</span><span className="live-dot">● LIVE</span></div><div className="phone-shell" ref={previewRef}>
            <div className="phone-status"><span>9:41</span><span>●●●  Wi-Fi  ▰</span></div>
            <div className="ig-header"><b>{fmt(data.username)}</b><div><Plus size={21}/><Menu size={21}/></div></div>
            <div className="ig-profile-top"><Avatar src={data.avatar} name={data.name} size={77}/><div className="ig-stats"><div><b>{fmt(data.posts)}</b><span>posts</span></div><div><b>{fmt(data.followers)}</b><span>followers</span></div><div><b>{fmt(data.following)}</b><span>following</span></div></div></div>
            <div className="ig-bio"><b>{fmt(data.name)} {data.verified&&<span className="verified">✓</span>}</b><p>{data.bio}</p><a>{data.website}</a></div>
            <div className="ig-buttons"><button>Following</button><button>Message</button><button className="add-person"><Users size={15}/></button></div>
            <div className="highlights">{['New','Life','Work','Travel'].map((x,i)=><div key={x}><div className={'highlight h'+i}>{['✦','☼','⌘','⌖'][i]}</div><small>{x}</small></div>)}</div>
            <div className="ig-tabs"><Grid3X3/><PlaySquare/><Users/></div>
            <div className="post-grid">{Array.from({length:9},(_,i)=><div className={'post p'+i} key={i}><span>{i%3===0?'▶':'♡'}</span></div>)}</div>
            <div className="ig-bottom"><Home/><SearchIcon/><Plus/><Video/><Avatar src={data.avatar} name={data.name} size={23}/></div>
          </div></section>}
        </div>}
        {active==='overview'&&<div className="content-stack"><div className="filter-row"><div><b>Insights overview</b><small>Sample account performance</small></div><select value={data.period} onChange={e=>update('period',e.target.value)}><option>Last 7 days</option><option>Last 30 days</option><option>Last 90 days</option></select></div><div className="metric-grid"><Metric label="Views" value={data.views} icon={Eye}/><Metric label="Accounts reached" value={data.reach} icon={Users}/><Metric label="Interactions" value={data.interactions} icon={Heart}/><Metric label="Net followers" value={data.netFollowers} icon={Users}/></div><section className="panel chart-panel"><div className="panel-heading"><div><h2>Views over time</h2><p>Sample daily activity · {data.period}</p></div><span className="chart-legend"><i/> Views</span></div><Bars values={values} labels={['1','3','5','7','9','11','13','15','17','19','21','23']}/><div className="axis-labels"><span>Day 1</span><span>Day 30</span></div></section><div className="edit-metrics panel"><div className="panel-heading"><div><h2>Edit overview metrics</h2><p>Use sample values to customize this demo dashboard.</p></div><SlidersHorizontal size={18}/></div><div className="form-grid"><Field label="Views" value={data.views} onChange={v=>update('views',v)}/><Field label="Accounts reached" value={data.reach} onChange={v=>update('reach',v)}/><Field label="Interactions" value={data.interactions} onChange={v=>update('interactions',v)}/><Field label="Net followers" value={data.netFollowers} onChange={v=>update('netFollowers',v)}/></div></div></div>}
        {active==='content'&&<div className="content-stack"><div className="filter-row"><div><b>Content performance</b><small>Sample content breakdown</small></div><select value={contentType} onChange={e=>setContentType(e.target.value)}><option>All</option><option>Posts</option><option>Reels</option><option>Stories</option></select></div><div className="metric-grid"><Metric label="Content views" value="1,284,520" delta="↑ 18.2%"/><Metric label="Likes" value="84,210" delta="↑ 9.4%"/><Metric label="Comments" value="3,482" delta="↑ 6.1%"/><Metric label="Shares" value="12,840" delta="↑ 22.5%"/></div><section className="panel chart-panel"><div className="panel-heading"><div><h2>{contentType} views</h2><p>Sample performance by content type</p></div></div><Bars values={[54,70,42,86,62,92,48,77,66,95,72,84]} labels={['M','T','W','T','F','S','S','M','T','W','T','F']}/></section><section className="panel"><div className="panel-heading"><div><h2>Top content</h2><p>Example posts ranked by views</p></div></div><div className="top-content">{[1,2,3].map((n,i)=><div className="top-row" key={n}><div className={'mini-post p'+i}/><div><b>{['Weekend moments ✨','A day in the city','Behind the scenes'][i]}</b><small>{['Photo · 3 days ago','Reel · 5 days ago','Carousel · 1 week ago'][i]}</small></div><strong>{['248K','182K','96K'][i]} views</strong></div>)}</div></section></div>}
        {active==='audience'&&<div className="content-stack"><div className="filter-row"><div><b>Audience insights</b><small>Sample audience demographics</small></div><span className="sample-tag">SAMPLE DATA</span></div><div className="audience-grid"><section className="panel"><div className="panel-heading"><div><h2>Age range</h2><p>Audience by age group</p></div></div>{['13–17','18–24','25–34','35–44'].map((label,i)=><div className="progress-row" key={label}><span>{label}</span><div className="progress"><i style={{width:data.age[i]+'%'}}/></div><b>{data.age[i]}%</b></div>)}<div className="edit-inline"><span>Edit age percentages</span>{data.age.map((v,i)=><input aria-label={'Age '+i} key={i} value={v} onChange={e=>update('age',data.age.map((x,j)=>i===j?e.target.value:x))}/>)}</div></section><section className="panel"><div className="panel-heading"><div><h2>Gender</h2><p>Audience distribution</p></div></div><div className="gender-donut"><div><b>{data.gender[0]}%</b><small>Women</small></div></div><div className="legend-list"><span><i className="pink"/> Women <b>{data.gender[0]}%</b></span><span><i className="purple"/> Men <b>{data.gender[1]}%</b></span><span><i className="grey"/> Other <b>{data.gender[2]}%</b></span></div><div className="edit-inline"><span>Edit gender %</span>{data.gender.map((v,i)=><input aria-label={'Gender '+i} key={i} value={v} onChange={e=>update('gender',data.gender.map((x,j)=>i===j?e.target.value:x))}/>)}</div></section></div><section className="panel"><div className="panel-heading"><div><h2>Top countries</h2><p>Audience by location · total {audienceTotal}%</p></div></div>{data.countries.map((c,i)=><div className="progress-row country" key={c.name}><span>{c.name}</span><div className="progress"><i style={{width:c.value+'%'}}/></div><b>{c.value}%</b><button className="tiny-edit" onClick={()=>{const n=prompt('Enter percentage for '+c.name,c.value);if(n!==null)update('countries',data.countries.map((x,j)=>j===i?{...x,value:Math.max(0,Math.min(100,Number(n)||0))}:x));}}>Edit</button></div>)}</section></div>}
        <footer className="footer-note">Insight Editor Pro <span>·</span> Independent demo tool <span>·</span> Not affiliated with Instagram or Meta</footer>
      </main>
    </div>
  </div>;
}
function SearchIcon(){return <span className="search-glyph"/>}
export default App;
