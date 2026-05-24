import { useState, useEffect, useCallback, useRef } from "react";
import {
  LayoutDashboard, Package, ShoppingCart, Factory, Target, ChevronDown,
  ChevronRight, LogOut, Menu, X, Bell, TrendingUp, DollarSign, Star,
  AlertTriangle, Plus, Search, Filter, Edit, Trash2, Eye, Download,
  ChevronLeft, BarChart2, Users, BookOpen, Box, Zap, Tag, Settings,
  Check, Clock, ArrowUp, ArrowDown, RefreshCw, FileText, Printer,
  Calendar, Hash, Percent, ShoppingBag, Home
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from "recharts";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const PRIMARY = "#d50c4c";
const CREDENTIALS = { email: "rafa17.mesquita@gmail.com", password: "Scuba1704@" };

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const INITIAL_PRODUCTS = [
  { id: 1, name: "Brigadeiro Gourmet", category: "Brigadeiro", price: 3.5, validity: 7, unit: "un", minStock: 20, photo: "" },
  { id: 2, name: "Brownie Recheado", category: "Brownie", price: 8.0, validity: 5, unit: "un", minStock: 10, photo: "" },
  { id: 3, name: "Trufa de Chocolate", category: "Trufa", price: 5.0, validity: 10, unit: "un", minStock: 15, photo: "" },
  { id: 4, name: "Bolo de Pote", category: "Bolo", price: 12.0, validity: 3, unit: "un", minStock: 5, photo: "" },
];

const INITIAL_INGREDIENTS = [
  { id: 1, name: "Chocolate ao Leite", manufacturer: "Harald", unit: "kg", minStock: 2, type: "Chocolate", cost: 28.0 },
  { id: 2, name: "Açúcar Refinado", manufacturer: "União", unit: "kg", minStock: 5, type: "Açúcar", cost: 4.5 },
  { id: 3, name: "Manteiga", manufacturer: "Aviação", unit: "kg", minStock: 2, type: "Laticínio", cost: 32.0 },
  { id: 4, name: "Leite Condensado", manufacturer: "Nestlé", unit: "lata", minStock: 10, type: "Laticínio", cost: 7.5 },
  { id: 5, name: "Creme de Leite", manufacturer: "Nestlé", unit: "cx", minStock: 8, type: "Laticínio", cost: 4.2 },
  { id: 6, name: "Farinha de Trigo", manufacturer: "Renata", unit: "kg", minStock: 3, type: "Farinha", cost: 5.8 },
];

const INITIAL_STOCK_RAW = [
  { id: 1, ingredientId: 1, name: "Chocolate ao Leite", lot: "L001", expiry: "2026-08-15", qty: 5, unit: "kg", cost: 28.0, entryDate: "2026-05-01" },
  { id: 2, ingredientId: 2, name: "Açúcar Refinado", lot: "L002", expiry: "2026-12-30", qty: 10, unit: "kg", cost: 4.5, entryDate: "2026-05-01" },
  { id: 3, ingredientId: 3, name: "Manteiga", lot: "L003", expiry: "2026-06-05", qty: 1.5, unit: "kg", cost: 32.0, entryDate: "2026-05-10" },
  { id: 4, ingredientId: 4, name: "Leite Condensado", lot: "L004", expiry: "2026-09-20", qty: 12, unit: "lata", cost: 7.5, entryDate: "2026-05-05" },
  { id: 5, ingredientId: 5, name: "Creme de Leite", lot: "L005", expiry: "2026-06-10", qty: 6, unit: "cx", cost: 4.2, entryDate: "2026-05-05" },
];

const INITIAL_STOCK_FINISHED = [
  { id: 1, productId: 1, name: "Brigadeiro Gourmet", lot: "PA001", mfgDate: "2026-05-20", expiry: "2026-05-27", qty: 48, unit: "un" },
  { id: 2, productId: 2, name: "Brownie Recheado", lot: "PA002", mfgDate: "2026-05-22", expiry: "2026-05-27", qty: 20, unit: "un" },
  { id: 3, productId: 3, name: "Trufa de Chocolate", lot: "PA003", mfgDate: "2026-05-18", expiry: "2026-05-28", qty: 30, unit: "un" },
];

const INITIAL_SALES = [
  { id: 1, productId: 1, product: "Brigadeiro Gourmet", client: "Maria Silva", qty: 20, price: 3.5, total: 70, date: "2026-05-10", payment: "PIX" },
  { id: 2, productId: 2, product: "Brownie Recheado", client: "João Costa", qty: 5, price: 8.0, total: 40, date: "2026-05-12", payment: "Cartão" },
  { id: 3, productId: 1, product: "Brigadeiro Gourmet", client: "Ana Lima", qty: 30, price: 3.5, total: 105, date: "2026-05-15", payment: "Dinheiro" },
  { id: 4, productId: 3, product: "Trufa de Chocolate", client: "Carlos Souza", qty: 10, price: 5.0, total: 50, date: "2026-05-18", payment: "PIX" },
  { id: 5, productId: 4, product: "Bolo de Pote", client: "Paula Ferreira", qty: 3, price: 12.0, total: 36, date: "2026-05-20", payment: "PIX" },
  { id: 6, productId: 2, product: "Brownie Recheado", client: "Lucas Pereira", qty: 8, price: 8.0, total: 64, date: "2026-05-22", payment: "Cartão" },
];

const INITIAL_GOALS = [
  { id: 1, month: 5, year: 2026, goal: 1000 },
  { id: 2, month: 4, year: 2026, goal: 800 },
];

const INITIAL_PRODUCTIONS = [
  { id: 1, opNumber: "OP-001", product: "Brigadeiro Gourmet", qty: 48, date: "2026-05-20", responsible: "Rafael", status: "Concluída", energyCost: 12.5 },
  { id: 2, opNumber: "OP-002", product: "Brownie Recheado", qty: 20, date: "2026-05-22", responsible: "Rafael", status: "Concluída", energyCost: 8.0 },
];

const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

// ─── LOGO COMPONENT ──────────────────────────────────────────────────────────
function DengoLogo({ size = "md" }) {
  const sizes = { sm: "h-8", md: "h-12", lg: "h-20" };
  return (
    <div className={`flex items-center justify-center ${sizes[size]}`}>
      <div style={{background: PRIMARY, borderRadius: "50%", padding: size === "lg" ? "12px" : "6px", display:"flex", alignItems:"center", justifyContent:"center"}}>
        <svg width={size==="lg"?80:size==="md"?40:28} height={size==="lg"?80:size==="md"?40:28} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill={PRIMARY}/>
          <text x="50" y="48" textAnchor="middle" fill="white" fontSize="26" fontWeight="bold" fontFamily="Georgia, serif">Dengo</text>
          <text x="50" y="68" textAnchor="middle" fill="white" fontSize="18" fontStyle="italic" fontFamily="Georgia, serif">doce</text>
          <path d="M20 20 Q35 10 50 15 Q65 10 80 20" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M20 80 Q35 90 50 85 Q65 90 80 80" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
      {size !== "sm" && (
        <div className="ml-2">
          <div style={{color: PRIMARY, fontSize: size==="lg"?"1.6rem":"1.1rem", fontWeight:"bold", fontFamily:"Georgia, serif", lineHeight:1}}>Dengo</div>
          <div style={{color: "#666", fontSize: size==="lg"?"1rem":"0.75rem", fontStyle:"italic", fontFamily:"Georgia, serif"}}>doce</div>
        </div>
      )}
    </div>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ toasts, remove }) {
  return (
    <div style={{position:"fixed",top:20,right:20,zIndex:9999,display:"flex",flexDirection:"column",gap:8}}>
      {toasts.map(t => (
        <div key={t.id} onClick={() => remove(t.id)} style={{
          background: t.type==="success"?"#22c55e":t.type==="error"?"#ef4444":PRIMARY,
          color:"white", padding:"10px 16px", borderRadius:10, cursor:"pointer",
          boxShadow:"0 4px 12px rgba(0,0,0,0.2)", fontSize:14, maxWidth:280,
          animation:"slideIn 0.3s ease"
        }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,padding:24,width:"100%",maxWidth:wide?700:480,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <h2 style={{fontWeight:"bold",fontSize:18,color:"#1a1a1a"}}>{title}</h2>
          <button onClick={onClose} style={{background:"#f5f5f5",border:"none",borderRadius:8,padding:"6px 10px",cursor:"pointer",fontSize:16}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── FIELD ────────────────────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div style={{marginBottom:14}}>
      <label style={{display:"block",fontSize:12,fontWeight:600,color:"#666",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}</label>
      {children}
    </div>
  );
}
function Input({ ...props }) {
  return <input {...props} style={{width:"100%",border:"1.5px solid #e5e7eb",borderRadius:8,padding:"8px 12px",fontSize:14,outline:"none",boxSizing:"border-box",...props.style}} />;
}
function Select({ children, ...props }) {
  return <select {...props} style={{width:"100%",border:"1.5px solid #e5e7eb",borderRadius:8,padding:"8px 12px",fontSize:14,outline:"none",background:"white",boxSizing:"border-box",...props.style}}>{children}</select>;
}
function Btn({ children, variant="primary", small, ...props }) {
  const bg = variant==="primary"?PRIMARY:variant==="danger"?"#ef4444":variant==="success"?"#22c55e":"#f3f4f6";
  const color = variant==="ghost"?"#374151":"white";
  return (
    <button {...props} style={{background:bg,color,border:"none",borderRadius:8,padding:small?"6px 12px":"10px 20px",fontSize:small?12:14,fontWeight:600,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,...props.style}}>
      {children}
    </button>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────────────────
function Card({ children, style }) {
  return <div style={{background:"white",borderRadius:14,padding:20,boxShadow:"0 1px 4px rgba(0,0,0,0.08)",border:"1px solid #f0f0f0",...style}}>{children}</div>;
}

// ─── KPI CARD ─────────────────────────────────────────────────────────────────
function KpiCard({ label, value, icon: Icon, color, sub }) {
  return (
    <Card>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <div style={{fontSize:12,color:"#888",fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>{label}</div>
          <div style={{fontSize:22,fontWeight:"bold",color:"#1a1a1a"}}>{value}</div>
          {sub && <div style={{fontSize:12,color:"#aaa",marginTop:4}}>{sub}</div>}
        </div>
        <div style={{background:`${color}15`,borderRadius:12,padding:10}}>
          <Icon size={22} color={color}/>
        </div>
      </div>
    </Card>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────────────────
function Badge({ children, color }) {
  const colors = {green:"#dcfce7:#16a34a", red:"#fee2e2:#dc2626", yellow:"#fef9c3:#ca8a04", blue:"#dbeafe:#2563eb", pink:"#fce7f3:#be185d"};
  const [bg, text] = (colors[color]||"#f3f4f6:#374151").split(":");
  return <span style={{background:bg,color:text,padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>{children}</span>;
}

// ─── TABLE ───────────────────────────────────────────────────────────────────
function Table({ cols, rows, onEdit, onDelete, onView }) {
  return (
    <div style={{overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead>
          <tr style={{background:"#fafafa"}}>
            {cols.map(c => <th key={c.key} style={{textAlign:"left",padding:"10px 12px",fontWeight:600,color:"#555",borderBottom:"2px solid #f0f0f0",whiteSpace:"nowrap"}}>{c.label}</th>)}
            {(onEdit||onDelete||onView) && <th style={{textAlign:"center",padding:"10px 12px",fontWeight:600,color:"#555",borderBottom:"2px solid #f0f0f0"}}>Ações</th>}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={cols.length+1} style={{textAlign:"center",padding:32,color:"#aaa"}}>Nenhum registro encontrado</td></tr>
          )}
          {rows.map((row, i) => (
            <tr key={row.id||i} style={{borderBottom:"1px solid #f5f5f5",transition:"background 0.15s"}} onMouseEnter={e=>e.currentTarget.style.background="#fafafa"} onMouseLeave={e=>e.currentTarget.style.background="white"}>
              {cols.map(c => <td key={c.key} style={{padding:"10px 12px",color:"#333"}}>{c.render ? c.render(row) : row[c.key]}</td>)}
              {(onEdit||onDelete||onView) && (
                <td style={{textAlign:"center",padding:"10px 12px"}}>
                  <div style={{display:"flex",gap:4,justifyContent:"center"}}>
                    {onView && <button onClick={()=>onView(row)} style={{background:"#dbeafe",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#2563eb"}}><Eye size={13}/></button>}
                    {onEdit && <button onClick={()=>onEdit(row)} style={{background:"#dcfce7",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#16a34a"}}><Edit size={13}/></button>}
                    {onDelete && <button onClick={()=>onDelete(row)} style={{background:"#fee2e2",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#dc2626"}}><Trash2 size={13}/></button>}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── SEARCH BAR ───────────────────────────────────────────────────────────────
function SearchBar({ value, onChange, placeholder }) {
  return (
    <div style={{position:"relative"}}>
      <Search size={15} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#aaa"}}/>
      <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder||"Pesquisar..."} style={{paddingLeft:32,border:"1.5px solid #e5e7eb",borderRadius:8,padding:"8px 12px 8px 32px",fontSize:14,outline:"none",width:220}}/>
    </div>
  );
}

// ─── PAGE HEADER ─────────────────────────────────────────────────────────────
function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
      <div>
        <h1 style={{fontSize:22,fontWeight:"bold",color:"#1a1a1a"}}>{title}</h1>
        {subtitle && <p style={{color:"#888",fontSize:14,marginTop:2}}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════════════════════════════════════

// ─── LOGIN ───────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setError("");
    if (email === CREDENTIALS.email && password === CREDENTIALS.password) {
      setLoading(true);
      setTimeout(() => { setLoading(false); onLogin(); }, 800);
    } else {
      setError("E-mail ou senha incorretos.");
    }
  };

  return (
    <div style={{minHeight:"100vh",background:`linear-gradient(135deg, ${PRIMARY} 0%, #8b0635 100%)`,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"white",borderRadius:24,padding:40,width:"100%",maxWidth:400,boxShadow:"0 24px 80px rgba(0,0,0,0.3)"}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <DengoLogo size="lg"/>
          <p style={{color:"#888",marginTop:12,fontSize:14}}>Sistema de Gestão para Confeitaria</p>
        </div>
        {error && <div style={{background:"#fee2e2",color:"#dc2626",padding:"10px 14px",borderRadius:8,marginBottom:16,fontSize:13}}>{error}</div>}
        <Field label="E-mail">
          <Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seu@email.com" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </Field>
        <Field label="Senha">
          <Input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </Field>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          <input type="checkbox" id="rem" checked={remember} onChange={e=>setRemember(e.target.checked)}/>
          <label htmlFor="rem" style={{fontSize:13,color:"#666",cursor:"pointer"}}>Lembrar acesso</label>
        </div>
        <button onClick={handle} disabled={loading} style={{width:"100%",background:PRIMARY,color:"white",border:"none",borderRadius:10,padding:"12px",fontSize:15,fontWeight:"bold",cursor:"pointer",opacity:loading?0.7:1}}>
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ data }) {
  const { sales, goals, stockRaw, stockFinished, productions } = data;
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  const [filterMonth, setFilterMonth] = useState(currentMonth);
  const [filterProduct, setFilterProduct] = useState("all");

  const monthlySales = sales.filter(s => {
    const d = new Date(s.date);
    return d.getMonth()+1 === filterMonth;
  });
  const totalFaturado = monthlySales.reduce((a,s) => a + s.total, 0);

  const goal = goals.find(g => g.month === filterMonth && g.year === currentYear);
  const goalValue = goal ? goal.goal : 0;
  const goalPct = goalValue > 0 ? Math.min(100, Math.round((totalFaturado/goalValue)*100)) : 0;

  // Top 10 products
  const productSales = {};
  sales.forEach(s => {
    productSales[s.product] = (productSales[s.product]||0) + s.qty;
  });
  const top10 = Object.entries(productSales).sort((a,b)=>b[1]-a[1]).slice(0,10);

  // Expiring items (15 days)
  const inDays = (dateStr) => {
    const d = new Date(dateStr);
    return Math.ceil((d - today) / (1000*60*60*24));
  };
  const expiringRaw = stockRaw.filter(s => inDays(s.expiry) <= 15 && inDays(s.expiry) >= 0);
  const expiringFinished = stockFinished.filter(s => inDays(s.expiry) <= 15 && inDays(s.expiry) >= 0);

  // Monthly chart data
  const chartData = MONTHS.map((m, i) => {
    const ms = sales.filter(s => new Date(s.date).getMonth() === i);
    const total = ms.reduce((a,s)=>a+s.total,0);
    const g = goals.find(g=>g.month===i+1&&g.year===currentYear);
    return { name: m, Faturado: total, Meta: g?g.goal:0 };
  });

  // Energy cost per month
  const energyData = MONTHS.map((m, i) => {
    const prods = productions.filter(p => {
      const d = new Date(p.date);
      return d.getMonth() === i;
    });
    return { name: m, "Custo Energético": prods.reduce((a,p)=>a+(p.energyCost||0),0) };
  });

  // Ingredients cost simulation
  const totalRawCost = stockRaw.reduce((a,s)=>a+(s.cost*s.qty),0);
  const totalEnergy = productions.reduce((a,p)=>a+(p.energyCost||0),0);
  const laborCost = totalFaturado * 0.15;
  const packagingCost = totalFaturado * 0.05;

  const gastoData = MONTHS.map((m, i) => {
    const ms = sales.filter(s => new Date(s.date).getMonth() === i);
    const fat = ms.reduce((a,s)=>a+s.total,0);
    return { name: m, "Gasto Total": fat > 0 ? fat * 0.55 : 0 };
  });

  return (
    <div>
      <PageHeader title="Dashboard" subtitle={`Visão geral — ${MONTHS[currentMonth-1]} ${currentYear}`}
        action={
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <Select value={filterMonth} onChange={e=>setFilterMonth(Number(e.target.value))} style={{width:"auto"}}>
              {MONTHS.map((m,i) => <option key={i} value={i+1}>{m}</option>)}
            </Select>
          </div>
        }
      />

      {/* KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16,marginBottom:24}}>
        <KpiCard label="Total Faturado" value={`R$ ${totalFaturado.toFixed(2)}`} icon={DollarSign} color={PRIMARY} sub={`Meta: R$ ${goalValue.toFixed(2)}`}/>
        <KpiCard label="Meta Atingida" value={`${goalPct}%`} icon={Target} color="#8b5cf6" sub={goalValue>0?`R$ ${totalFaturado.toFixed(2)} / R$ ${goalValue.toFixed(2)}`:"Sem meta definida"}/>
        <KpiCard label="Pró-labore" value={`R$ ${(totalFaturado*0.1).toFixed(2)}`} icon={Users} color="#06b6d4" sub="10% do faturamento"/>
        <KpiCard label="Lucro Estimado" value={`R$ ${(totalFaturado*0.35).toFixed(2)}`} icon={TrendingUp} color="#22c55e" sub="~35% de margem"/>
      </div>

      {/* Charts */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:16,marginBottom:24}}>
        <Card>
          <h3 style={{fontWeight:700,marginBottom:16,fontSize:14,color:"#333"}}>Faturado vs Meta (Mensal)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
              <XAxis dataKey="name" tick={{fontSize:11}} />
              <YAxis tick={{fontSize:11}}/>
              <Tooltip formatter={v=>`R$ ${v.toFixed(2)}`}/>
              <Legend/>
              <Bar dataKey="Faturado" fill={PRIMARY} radius={[4,4,0,0]}/>
              <Bar dataKey="Meta" fill="#ddd" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{fontWeight:700,marginBottom:16,fontSize:14,color:"#333"}}>Custo Energético da Produção</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={energyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
              <XAxis dataKey="name" tick={{fontSize:11}} />
              <YAxis tick={{fontSize:11}}/>
              <Tooltip formatter={v=>`R$ ${v.toFixed(2)}`}/>
              <Bar dataKey="Custo Energético" fill="#f59e0b" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{fontWeight:700,marginBottom:16,fontSize:14,color:"#333"}}>Gasto Total Mensal</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={gastoData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
              <XAxis dataKey="name" tick={{fontSize:11}} />
              <YAxis tick={{fontSize:11}}/>
              <Tooltip formatter={v=>`R$ ${v.toFixed(2)}`}/>
              <Bar dataKey="Gasto Total" fill="#8b5cf6" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Lists */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
        <Card>
          <h3 style={{fontWeight:700,marginBottom:12,fontSize:14,color:"#333",display:"flex",alignItems:"center",gap:6}}><Star size={14} color="#f59e0b"/> Top 10 Produtos Mais Vendidos</h3>
          {top10.length === 0 ? <p style={{color:"#aaa",fontSize:13}}>Sem dados</p> : (
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {top10.map(([name, qty], i) => (
                <div key={name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 8px",background:i===0?"#fff7ed":"#fafafa",borderRadius:8}}>
                  <span style={{fontSize:13,color:"#333"}}>{i+1}. {name}</span>
                  <Badge color={i===0?"yellow":"blue"}>{qty} un</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 style={{fontWeight:700,marginBottom:12,fontSize:14,color:"#333",display:"flex",alignItems:"center",gap:6}}><AlertTriangle size={14} color="#ef4444"/> Alertas de Vencimento (15 dias)</h3>
          {expiringRaw.length + expiringFinished.length === 0 ? (
            <p style={{color:"#aaa",fontSize:13}}>Nenhum item próximo ao vencimento ✓</p>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {expiringRaw.map(s => (
                <div key={s.id} style={{background:"#fff7ed",padding:"6px 10px",borderRadius:8,fontSize:12,borderLeft:`3px solid #f59e0b`}}>
                  <strong>{s.name}</strong> <span style={{color:"#888"}}>— MP | Vence: {s.expiry} | {inDays(s.expiry)}d</span>
                </div>
              ))}
              {expiringFinished.map(s => (
                <div key={s.id} style={{background:"#fee2e2",padding:"6px 10px",borderRadius:8,fontSize:12,borderLeft:`3px solid #ef4444`}}>
                  <strong>{s.name}</strong> <span style={{color:"#888"}}>— PA | Vence: {s.expiry} | {inDays(s.expiry)}d</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 style={{fontWeight:700,marginBottom:12,fontSize:14,color:"#333",display:"flex",alignItems:"center",gap:6}}><Package size={14} color={PRIMARY}/> Estoque Baixo — Matéria-Prima</h3>
          {stockRaw.filter(s => {
            const ingredient = data.ingredients.find(i=>i.id===s.ingredientId);
            return ingredient && s.qty <= ingredient.minStock;
          }).length === 0 ? (
            <p style={{color:"#aaa",fontSize:13}}>Todos os estoques estão OK ✓</p>
          ) : (
            stockRaw.filter(s => {
              const ingredient = data.ingredients.find(i=>i.id===s.ingredientId);
              return ingredient && s.qty <= ingredient.minStock;
            }).map(s => (
              <div key={s.id} style={{background:"#fce7f3",padding:"6px 10px",borderRadius:8,fontSize:12,borderLeft:`3px solid ${PRIMARY}`,marginBottom:4}}>
                <strong>{s.name}</strong> <span style={{color:"#888"}}>— {s.qty} {s.unit} (mín: {data.ingredients.find(i=>i.id===s.ingredientId)?.minStock})</span>
              </div>
            ))
          )}
        </Card>

        <Card>
          <h3 style={{fontWeight:700,marginBottom:12,fontSize:14,color:"#333",display:"flex",alignItems:"center",gap:6}}><BarChart2 size={14} color="#06b6d4"/> Meta do Mês</h3>
          <div style={{textAlign:"center",padding:"12px 0"}}>
            <div style={{fontSize:36,fontWeight:"bold",color:PRIMARY}}>{goalPct}%</div>
            <div style={{color:"#888",fontSize:13,marginBottom:12}}>da meta atingida</div>
            <div style={{background:"#f0f0f0",borderRadius:50,height:10,overflow:"hidden"}}>
              <div style={{background:goalPct>=100?"#22c55e":PRIMARY,height:"100%",width:`${goalPct}%`,borderRadius:50,transition:"width 0.5s"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:8,fontSize:12,color:"#888"}}>
              <span>R$ {totalFaturado.toFixed(2)}</span>
              <span>R$ {goalValue.toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── STOCK RAW ────────────────────────────────────────────────────────────────
function StockRaw({ data, setData, toast }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const filtered = data.stockRaw.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => { setEditing(null); setForm({ name:"", lot:"", expiry:"", qty:"", unit:"un", cost:"", entryDate: new Date().toISOString().split("T")[0], ingredientId:"" }); setModal(true); };
  const openEdit = (row) => { setEditing(row); setForm({...row}); setModal(true); };
  const save = () => {
    if (!form.name || !form.lot || !form.qty) { toast("Preencha os campos obrigatórios","error"); return; }
    if (editing) {
      setData(d => ({...d, stockRaw: d.stockRaw.map(s => s.id===editing.id ? {...form, id:editing.id} : s)}));
      toast("Atualizado com sucesso!");
    } else {
      setData(d => ({...d, stockRaw: [...d.stockRaw, {...form, id: Date.now(), qty: Number(form.qty), cost: Number(form.cost)}]}));
      toast("Adicionado com sucesso!");
    }
    setModal(false);
  };
  const del = (row) => {
    setData(d => ({...d, stockRaw: d.stockRaw.filter(s => s.id!==row.id)}));
    toast("Removido.");
  };

  const today = new Date();
  const inDays = (dateStr) => Math.ceil((new Date(dateStr) - today) / (1000*60*60*24));

  return (
    <div>
      <PageHeader title="Estoque de Matéria-Prima" subtitle="Controle de ingredientes e insumos"
        action={<Btn onClick={openAdd}><Plus size={14}/> Adicionar</Btn>}
      />
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16,flexWrap:"wrap",gap:8}}>
          <SearchBar value={search} onChange={setSearch}/>
          <div style={{fontSize:12,color:"#888",alignSelf:"center"}}>{filtered.length} registros</div>
        </div>
        <Table
          cols={[
            {key:"name", label:"Matéria-Prima"},
            {key:"lot", label:"Lote"},
            {key:"expiry", label:"Validade", render: r => {
              const d = inDays(r.expiry);
              return <span style={{color: d<=15?"#ef4444":d<=30?"#f59e0b":"#22c55e"}}>{r.expiry} ({d}d)</span>;
            }},
            {key:"qty", label:"Qtd", render: r => `${r.qty} ${r.unit}`},
            {key:"cost", label:"Valor Unit.", render: r => `R$ ${Number(r.cost).toFixed(2)}`},
            {key:"entryDate", label:"Entrada"},
          ]}
          rows={filtered}
          onEdit={openEdit}
          onDelete={del}
        />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title={editing?"Editar Matéria-Prima":"Nova Matéria-Prima"}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
          <Field label="Matéria-Prima *"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field>
          <Field label="Lote *"><Input value={form.lot||""} onChange={e=>setForm(f=>({...f,lot:e.target.value}))}/></Field>
          <Field label="Data de Validade"><Input type="date" value={form.expiry||""} onChange={e=>setForm(f=>({...f,expiry:e.target.value}))}/></Field>
          <Field label="Data de Entrada"><Input type="date" value={form.entryDate||""} onChange={e=>setForm(f=>({...f,entryDate:e.target.value}))}/></Field>
          <Field label="Quantidade *"><Input type="number" value={form.qty||""} onChange={e=>setForm(f=>({...f,qty:e.target.value}))}/></Field>
          <Field label="Unidade"><Select value={form.unit||"kg"} onChange={e=>setForm(f=>({...f,unit:e.target.value}))}><option>kg</option><option>g</option><option>L</option><option>ml</option><option>un</option><option>cx</option><option>lata</option></Select></Field>
          <Field label="Valor Pago (Unit.)"><Input type="number" step="0.01" value={form.cost||""} onChange={e=>setForm(f=>({...f,cost:e.target.value}))}/></Field>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>Cancelar</Btn>
          <Btn onClick={save}>{editing?"Salvar":"Adicionar"}</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─── STOCK FINISHED ───────────────────────────────────────────────────────────
function StockFinished({ data, setData, toast }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const filtered = data.stockFinished.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const today = new Date();
  const inDays = (dateStr) => Math.ceil((new Date(dateStr) - today) / (1000*60*60*24));

  const genLot = () => {
    const n = data.stockFinished.length + 1;
    return `PA${String(n).padStart(3,"0")}`;
  };

  const openAdd = () => { setEditing(null); setForm({ name:"", lot: genLot(), mfgDate: new Date().toISOString().split("T")[0], expiry:"", qty:"", unit:"un" }); setModal(true); };
  const openEdit = (row) => { setEditing(row); setForm({...row}); setModal(true); };
  const save = () => {
    if (!form.name || !form.qty) { toast("Preencha os campos obrigatórios","error"); return; }
    if (editing) {
      setData(d => ({...d, stockFinished: d.stockFinished.map(s => s.id===editing.id ? {...form, id:editing.id} : s)}));
      toast("Atualizado!");
    } else {
      setData(d => ({...d, stockFinished: [...d.stockFinished, {...form, id: Date.now(), qty: Number(form.qty)}]}));
      toast("Adicionado!");
    }
    setModal(false);
  };
  const del = (row) => { setData(d=>({...d,stockFinished:d.stockFinished.filter(s=>s.id!==row.id)})); toast("Removido."); };

  return (
    <div>
      <PageHeader title="Estoque de Produto Acabado" subtitle="Controle de produtos prontos para venda"
        action={<Btn onClick={openAdd}><Plus size={14}/> Adicionar</Btn>}
      />
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16,flexWrap:"wrap",gap:8}}>
          <SearchBar value={search} onChange={setSearch}/>
        </div>
        <Table
          cols={[
            {key:"name", label:"Produto"},
            {key:"lot", label:"Lote"},
            {key:"mfgDate", label:"Fabricação"},
            {key:"expiry", label:"Validade", render: r => {
              const d = inDays(r.expiry);
              return <span style={{color: d<=7?"#ef4444":d<=15?"#f59e0b":"#22c55e"}}>{r.expiry} ({d}d)</span>;
            }},
            {key:"qty", label:"Qtd", render: r => `${r.qty} ${r.unit}`},
          ]}
          rows={filtered}
          onEdit={openEdit}
          onDelete={del}
        />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title={editing?"Editar Produto Acabado":"Novo Produto Acabado"}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
          <div style={{gridColumn:"1/-1"}}>
            <Field label="Produto *">
              <Select value={form.productId||""} onChange={e=>{
                const p = data.products.find(x=>x.id===Number(e.target.value));
                setForm(f=>({...f, productId:Number(e.target.value), name:p?p.name:f.name, unit:p?p.unit:f.unit}));
              }}>
                <option value="">Selecione...</option>
                {data.products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Lote"><Input value={form.lot||""} onChange={e=>setForm(f=>({...f,lot:e.target.value}))}/></Field>
          <Field label="Data Fabricação"><Input type="date" value={form.mfgDate||""} onChange={e=>setForm(f=>({...f,mfgDate:e.target.value}))}/></Field>
          <Field label="Data Validade"><Input type="date" value={form.expiry||""} onChange={e=>setForm(f=>({...f,expiry:e.target.value}))}/></Field>
          <Field label="Quantidade *"><Input type="number" value={form.qty||""} onChange={e=>setForm(f=>({...f,qty:e.target.value}))}/></Field>
          <Field label="Unidade"><Select value={form.unit||"un"} onChange={e=>setForm(f=>({...f,unit:e.target.value}))}><option>un</option><option>cx</option><option>kg</option><option>g</option></Select></Field>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>Cancelar</Btn>
          <Btn onClick={save}>{editing?"Salvar":"Adicionar"}</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─── CADASTROS ────────────────────────────────────────────────────────────────
function Cadastros({ data, setData, toast }) {
  const [tab, setTab] = useState("products");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [recipeModal, setRecipeModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [recipeForm, setRecipeForm] = useState({ ingredients:[], packaging:"", energyCost:0, laborPct:15, profitPct:30, prolaborePct:10 });

  const tabs = [
    {key:"products", label:"Produtos"},
    {key:"ingredients", label:"Matérias-Primas"},
    {key:"packaging", label:"Embalagens"},
  ];

  const rows = () => {
    const q = search.toLowerCase();
    if (tab==="products") return data.products.filter(p=>p.name.toLowerCase().includes(q));
    if (tab==="ingredients") return data.ingredients.filter(i=>i.name.toLowerCase().includes(q));
    if (tab==="packaging") return (data.packaging||[]).filter(p=>p.name.toLowerCase().includes(q));
    return [];
  };

  const openAdd = () => {
    setEditing(null);
    if(tab==="products") setForm({name:"",category:"",price:"",validity:"",unit:"un",minStock:"",photo:""});
    else if(tab==="ingredients") setForm({name:"",manufacturer:"",unit:"kg",minStock:"",type:"",cost:""});
    else setForm({name:"",color:"",type:"Forminhas",qty:"",cost:""});
    setModal(true);
  };
  const openEdit = (row) => { setEditing(row); setForm({...row}); setModal(true); };

  const save = () => {
    const key = tab;
    if (!form.name) { toast("Preencha o nome","error"); return; }
    if (editing) {
      setData(d=>({...d,[key]:d[key].map(r=>r.id===editing.id?{...form,id:editing.id}:r)}));
      toast("Atualizado!");
    } else {
      const newItem = {...form, id: Date.now()};
      setData(d=>({...d,[key]:[...(d[key]||[]),newItem]}));
      toast("Cadastrado!");
      if(tab==="products"){
        setEditing(newItem);
        setRecipeForm({ productId: newItem.id, ingredients:[], packaging:"", energyCost:0, laborPct:15, profitPct:30, prolaborePct:10 });
        setModal(false);
        setTimeout(()=>setRecipeModal(true),100);
        return;
      }
    }
    setModal(false);
  };

  const del = (row) => {
    setData(d=>({...d,[tab]:(d[tab]||[]).filter(r=>r.id!==row.id)}));
    toast("Removido.");
  };

  const calcRecipeCost = () => {
    const ingCost = recipeForm.ingredients.reduce((a,ri)=>{
      const ing = data.ingredients.find(i=>i.id===Number(ri.ingredientId));
      return a + (ing ? ing.cost * Number(ri.qty||0) : 0);
    },0);
    const pkg = (data.packaging||[]).find(p=>p.id===Number(recipeForm.packaging));
    const pkgCost = pkg ? Number(pkg.cost) : 0;
    const energy = Number(recipeForm.energyCost||0);
    const total = ingCost + pkgCost + energy;
    const labor = total * (recipeForm.laborPct/100);
    const subtotal = total + labor;
    const profit = subtotal * (recipeForm.profitPct/100);
    const prolabore = subtotal * (recipeForm.prolaborePct/100);
    return { ingCost, pkgCost, energy, total, labor, subtotal, profit, prolabore, suggested: subtotal + profit + prolabore };
  };

  const saveRecipe = () => {
    const cost = calcRecipeCost();
    const recipe = { ...recipeForm, id: Date.now(), productId: editing?.id, cost };
    setData(d=>({...d, recipes:[...(d.recipes||[]).filter(r=>r.productId!==editing?.id), recipe]}));
    toast("Receita salva!");
    setRecipeModal(false);
  };

  const productCols = [
    {key:"name",label:"Produto"},
    {key:"category",label:"Categoria"},
    {key:"price",label:"Preço",render:r=>`R$ ${Number(r.price).toFixed(2)}`},
    {key:"unit",label:"Un."},
    {key:"minStock",label:"Est. Mín."},
  ];
  const ingCols = [
    {key:"name",label:"Matéria-Prima"},
    {key:"manufacturer",label:"Fabricante"},
    {key:"unit",label:"Un."},
    {key:"type",label:"Tipo"},
    {key:"cost",label:"Custo",render:r=>`R$ ${Number(r.cost).toFixed(2)}`},
  ];
  const pkgCols = [
    {key:"name",label:"Nome/Tipo"},
    {key:"type",label:"Tipo"},
    {key:"color",label:"Cor"},
    {key:"qty",label:"Qtd"},
    {key:"cost",label:"Custo Unit.",render:r=>`R$ ${Number(r.cost).toFixed(2)}`},
  ];
  const colsMap = {products:productCols, ingredients:ingCols, packaging:pkgCols};

  const c = calcRecipeCost();

  return (
    <div>
      <PageHeader title="Cadastros" subtitle="Gerencie produtos, ingredientes e embalagens"
        action={<Btn onClick={openAdd}><Plus size={14}/> Novo</Btn>}
      />
      <div style={{display:"flex",gap:4,marginBottom:16,background:"#f5f5f5",padding:4,borderRadius:10,width:"fit-content"}}>
        {tabs.map(t=>(
          <button key={t.key} onClick={()=>{setTab(t.key);setSearch("");}} style={{padding:"6px 16px",borderRadius:8,border:"none",background:tab===t.key?"white":"transparent",cursor:"pointer",fontSize:13,fontWeight:tab===t.key?600:400,color:tab===t.key?PRIMARY:"#666",boxShadow:tab===t.key?"0 1px 4px rgba(0,0,0,0.1)":"none"}}>
            {t.label}
          </button>
        ))}
      </div>
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
          <SearchBar value={search} onChange={setSearch}/>
          {tab==="products" && <Btn small variant="ghost" onClick={()=>{ if(editing){setRecipeForm({...(data.recipes||[]).find(r=>r.productId===editing?.id)||{ingredients:[],packaging:"",energyCost:0,laborPct:15,profitPct:30,prolaborePct:10},productId:editing?.id});setRecipeModal(true);}else toast("Selecione um produto primeiro","error");}}><BookOpen size={13}/> Ver Receita</Btn>}
        </div>
        <Table cols={colsMap[tab]||[]} rows={rows()} onEdit={row=>{setEditing(row);openEdit(row);}} onDelete={del}/>
      </Card>

      {/* Product / Ingredient / Packaging Modal */}
      <Modal open={modal} onClose={()=>setModal(false)} title={editing?(tab==="products"?"Editar Produto":tab==="ingredients"?"Editar Matéria-Prima":"Editar Embalagem"):(tab==="products"?"Novo Produto":tab==="ingredients"?"Nova Matéria-Prima":"Nova Embalagem")}>
        {tab==="products" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
            <div style={{gridColumn:"1/-1"}}><Field label="Descrição *"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field></div>
            <Field label="Categoria"><Input value={form.category||""} onChange={e=>setForm(f=>({...f,category:e.target.value}))}/></Field>
            <Field label="Preço de Venda"><Input type="number" step="0.01" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></Field>
            <Field label="Validade (dias)"><Input type="number" value={form.validity||""} onChange={e=>setForm(f=>({...f,validity:e.target.value}))}/></Field>
            <Field label="Unidade"><Select value={form.unit||"un"} onChange={e=>setForm(f=>({...f,unit:e.target.value}))}><option>un</option><option>cx</option><option>kg</option><option>g</option></Select></Field>
            <Field label="Estoque Mínimo"><Input type="number" value={form.minStock||""} onChange={e=>setForm(f=>({...f,minStock:e.target.value}))}/></Field>
          </div>
        )}
        {tab==="ingredients" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
            <div style={{gridColumn:"1/-1"}}><Field label="Descrição *"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field></div>
            <Field label="Fabricante"><Input value={form.manufacturer||""} onChange={e=>setForm(f=>({...f,manufacturer:e.target.value}))}/></Field>
            <Field label="Tipo"><Input value={form.type||""} onChange={e=>setForm(f=>({...f,type:e.target.value}))}/></Field>
            <Field label="Unidade de Medida"><Select value={form.unit||"kg"} onChange={e=>setForm(f=>({...f,unit:e.target.value}))}><option>kg</option><option>g</option><option>L</option><option>ml</option><option>un</option><option>cx</option><option>lata</option></Select></Field>
            <Field label="Estoque Mínimo"><Input type="number" value={form.minStock||""} onChange={e=>setForm(f=>({...f,minStock:e.target.value}))}/></Field>
            <div style={{gridColumn:"1/-1"}}><Field label="Custo Unitário"><Input type="number" step="0.01" value={form.cost||""} onChange={e=>setForm(f=>({...f,cost:e.target.value}))}/></Field></div>
          </div>
        )}
        {tab==="packaging" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
            <div style={{gridColumn:"1/-1"}}><Field label="Descrição *"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field></div>
            <Field label="Tipo"><Select value={form.type||"Forminhas"} onChange={e=>setForm(f=>({...f,type:e.target.value}))}><option>Forminhas</option><option>Sacos para brownie</option><option>Embalagem slice</option><option>Caixas</option></Select></Field>
            <Field label="Cor"><Input value={form.color||""} onChange={e=>setForm(f=>({...f,color:e.target.value}))}/></Field>
            <Field label="Quantidade"><Input type="number" value={form.qty||""} onChange={e=>setForm(f=>({...f,qty:e.target.value}))}/></Field>
            <Field label="Custo Unitário"><Input type="number" step="0.01" value={form.cost||""} onChange={e=>setForm(f=>({...f,cost:e.target.value}))}/></Field>
          </div>
        )}
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>Cancelar</Btn>
          <Btn onClick={save}>{editing?"Salvar":(tab==="products"?"Salvar e Adicionar Receita":"Cadastrar")}</Btn>
        </div>
      </Modal>

      {/* Recipe Modal */}
      <Modal open={recipeModal} onClose={()=>setRecipeModal(false)} title="Receita do Produto" wide>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div style={{gridColumn:"1/-1"}}>
            <div style={{background:"#fce7f3",padding:10,borderRadius:8,fontSize:13,marginBottom:12}}>
              <strong>Produto:</strong> {editing?.name}
            </div>
          </div>

          <div style={{gridColumn:"1/-1"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <strong style={{fontSize:13}}>Ingredientes</strong>
              <Btn small onClick={()=>setRecipeForm(f=>({...f,ingredients:[...f.ingredients,{ingredientId:"",qty:""}]}))}>
                <Plus size={12}/> Adicionar
              </Btn>
            </div>
            {recipeForm.ingredients.map((ri,i)=>(
              <div key={i} style={{display:"flex",gap:8,marginBottom:8,alignItems:"center"}}>
                <Select value={ri.ingredientId} onChange={e=>{const arr=[...recipeForm.ingredients];arr[i].ingredientId=e.target.value;setRecipeForm(f=>({...f,ingredients:arr}));}} style={{flex:2}}>
                  <option value="">Selecione...</option>
                  {data.ingredients.map(ing=><option key={ing.id} value={ing.id}>{ing.name} ({ing.unit})</option>)}
                </Select>
                <Input type="number" placeholder="Qtd" value={ri.qty} onChange={e=>{const arr=[...recipeForm.ingredients];arr[i].qty=e.target.value;setRecipeForm(f=>({...f,ingredients:arr}));}} style={{flex:1,width:"auto"}}/>
                <button onClick={()=>{const arr=recipeForm.ingredients.filter((_,j)=>j!==i);setRecipeForm(f=>({...f,ingredients:arr}));}} style={{background:"#fee2e2",border:"none",borderRadius:6,padding:"6px 8px",cursor:"pointer",color:"#dc2626"}}>✕</button>
              </div>
            ))}
          </div>

          <Field label="Embalagem">
            <Select value={recipeForm.packaging||""} onChange={e=>setRecipeForm(f=>({...f,packaging:e.target.value}))}>
              <option value="">Nenhuma</option>
              {(data.packaging||[]).map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
            </Select>
          </Field>
          <Field label="Custo Energético (R$)">
            <Input type="number" step="0.01" value={recipeForm.energyCost||0} onChange={e=>setRecipeForm(f=>({...f,energyCost:e.target.value}))}/>
          </Field>
          <Field label="% Mão de Obra">
            <Input type="number" value={recipeForm.laborPct||15} onChange={e=>setRecipeForm(f=>({...f,laborPct:Number(e.target.value)}))}/>
          </Field>
          <Field label="% Lucro">
            <Input type="number" value={recipeForm.profitPct||30} onChange={e=>setRecipeForm(f=>({...f,profitPct:Number(e.target.value)}))}/>
          </Field>
          <Field label="% Pró-labore">
            <Input type="number" value={recipeForm.prolaborePct||10} onChange={e=>setRecipeForm(f=>({...f,prolaborePct:Number(e.target.value)}))}/>
          </Field>

          <div style={{background:"#f9fafb",padding:12,borderRadius:10,fontSize:13}}>
            <div style={{fontWeight:700,marginBottom:8,color:PRIMARY}}>Custo Calculado</div>
            <div style={{display:"flex",flexDirection:"column",gap:4}}>
              <div style={{display:"flex",justifyContent:"space-between"}}><span>Ingredientes</span><span>R$ {c.ingCost.toFixed(2)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between"}}><span>Embalagem</span><span>R$ {c.pkgCost.toFixed(2)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between"}}><span>Energia</span><span>R$ {Number(recipeForm.energyCost||0).toFixed(2)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between"}}><span>Mão de obra ({recipeForm.laborPct}%)</span><span>R$ {c.labor.toFixed(2)}</span></div>
              <div style={{borderTop:"1px solid #e5e7eb",paddingTop:4,marginTop:4}}/>
              <div style={{display:"flex",justifyContent:"space-between",fontWeight:700,color:PRIMARY}}><span>Preço Sugerido</span><span>R$ {c.suggested.toFixed(2)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",color:"#888",fontSize:12}}><span>Margem de Lucro</span><span>R$ {c.profit.toFixed(2)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",color:"#888",fontSize:12}}><span>Pró-labore</span><span>R$ {c.prolabore.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn variant="ghost" onClick={()=>setRecipeModal(false)}>Fechar</Btn>
          <Btn onClick={saveRecipe}><Check size={14}/> Salvar Receita</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─── PRODUCTION ───────────────────────────────────────────────────────────────
function Production({ data, setData, toast }) {
  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [current, setCurrent] = useState(null);
  const [form, setForm] = useState({productId:"", qty:1, responsible:"Rafael", date: new Date().toISOString().split("T")[0]});

  const genOpNumber = () => {
    const n = data.productions.length + 1;
    return `OP-${String(n).padStart(3,"0")}`;
  };

  const calcProduction = () => {
    const product = data.products.find(p=>p.id===Number(form.productId));
    const recipe = (data.recipes||[]).find(r=>r.productId===Number(form.productId));
    if (!product || !recipe) return null;
    const qty = Number(form.qty);
    const ingredients = (recipe.ingredients||[]).map(ri=>{
      const ing = data.ingredients.find(i=>i.id===Number(ri.ingredientId));
      return ing ? { ...ing, needed: Number(ri.qty) * qty, unit: ing.unit } : null;
    }).filter(Boolean);
    const energyCost = Number(recipe.energyCost||0) * qty;
    return { product, recipe, ingredients, energyCost, qty };
  };

  const generate = () => {
    const calc = calcProduction();
    if (!calc) { toast("Produto ou receita não encontrados","error"); return; }
    const op = {
      id: Date.now(),
      opNumber: genOpNumber(),
      product: calc.product.name,
      productId: calc.product.id,
      qty: calc.qty,
      date: form.date,
      responsible: form.responsible,
      status: "Pendente",
      energyCost: calc.energyCost,
      ingredients: calc.ingredients,
    };
    setData(d=>({...d, productions:[...d.productions, op]}));
    setCurrent(op);
    setModal(false);
    setViewModal(true);
    toast("Ordem de produção gerada!");
  };

  const confirm = (op) => {
    // Deduct from raw stock and add to finished stock
    setData(d => {
      let newRawStock = [...d.stockRaw];
      (op.ingredients||[]).forEach(ing => {
        const idx = newRawStock.findIndex(s=>s.ingredientId===ing.id || s.name===ing.name);
        if (idx>=0) newRawStock[idx] = {...newRawStock[idx], qty: Math.max(0, newRawStock[idx].qty - ing.needed)};
      });

      const mfgDate = op.date;
      const product = d.products.find(p=>p.id===op.productId);
      const validityDays = product?.validity || 7;
      const expiry = new Date(new Date(mfgDate).getTime() + validityDays*24*60*60*1000).toISOString().split("T")[0];

      const newFinished = [...d.stockFinished, {
        id: Date.now(),
        productId: op.productId,
        name: op.product,
        lot: `PA-${op.opNumber}`,
        mfgDate,
        expiry,
        qty: op.qty,
        unit: product?.unit || "un",
      }];

      const newProductions = d.productions.map(p=>p.id===op.id?{...p,status:"Concluída"}:p);
      return {...d, stockRaw:newRawStock, stockFinished:newFinished, productions:newProductions};
    });
    toast("Produção confirmada! Estoque atualizado.");
    setViewModal(false);
  };

  const del = (op) => { setData(d=>({...d,productions:d.productions.filter(p=>p.id!==op.id)})); toast("Removida."); };

  return (
    <div>
      <PageHeader title="Ordens de Produção" subtitle="Controle e geração de ordens de produção"
        action={<Btn onClick={()=>setModal(true)}><Plus size={14}/> Nova OP</Btn>}
      />
      <Card>
        <Table
          cols={[
            {key:"opNumber",label:"Nº OP"},
            {key:"product",label:"Produto"},
            {key:"qty",label:"Qtd"},
            {key:"date",label:"Data"},
            {key:"responsible",label:"Responsável"},
            {key:"energyCost",label:"Custo Energético",render:r=>`R$ ${Number(r.energyCost).toFixed(2)}`},
            {key:"status",label:"Status",render:r=><Badge color={r.status==="Concluída"?"green":r.status==="Em andamento"?"blue":"yellow"}>{r.status}</Badge>},
          ]}
          rows={data.productions}
          onView={op=>{setCurrent(op);setViewModal(true);}}
          onDelete={del}
        />
      </Card>

      <Modal open={modal} onClose={()=>setModal(false)} title="Nova Ordem de Produção">
        <Field label="Produto">
          <Select value={form.productId} onChange={e=>setForm(f=>({...f,productId:e.target.value}))}>
            <option value="">Selecione...</option>
            {data.products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
        </Field>
        <Field label="Quantidade"><Input type="number" value={form.qty} onChange={e=>setForm(f=>({...f,qty:e.target.value}))}/></Field>
        <Field label="Data de Produção"><Input type="date" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
        <Field label="Responsável"><Input value={form.responsible} onChange={e=>setForm(f=>({...f,responsible:e.target.value}))}/></Field>
        {form.productId && !(data.recipes||[]).find(r=>r.productId===Number(form.productId)) && (
          <div style={{background:"#fff7ed",padding:10,borderRadius:8,fontSize:12,color:"#92400e",marginBottom:12}}>
            ⚠️ Este produto não possui receita cadastrada.
          </div>
        )}
        <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>Cancelar</Btn>
          <Btn onClick={generate}><FileText size={14}/> Gerar OP</Btn>
        </div>
      </Modal>

      <Modal open={viewModal} onClose={()=>setViewModal(false)} title={`Ordem de Produção — ${current?.opNumber}`} wide>
        {current && (
          <div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:16}}>
              <div style={{background:"#fce7f3",padding:12,borderRadius:8}}><div style={{fontSize:11,color:"#888"}}>Produto</div><div style={{fontWeight:700}}>{current.product}</div></div>
              <div style={{background:"#fce7f3",padding:12,borderRadius:8}}><div style={{fontSize:11,color:"#888"}}>Quantidade</div><div style={{fontWeight:700}}>{current.qty} un</div></div>
              <div style={{background:"#fce7f3",padding:12,borderRadius:8}}><div style={{fontSize:11,color:"#888"}}>Data</div><div style={{fontWeight:700}}>{current.date}</div></div>
              <div style={{background:"#fce7f3",padding:12,borderRadius:8}}><div style={{fontSize:11,color:"#888"}}>Responsável</div><div style={{fontWeight:700}}>{current.responsible}</div></div>
              <div style={{background:"#fce7f3",padding:12,borderRadius:8}}><div style={{fontSize:11,color:"#888"}}>Custo Energético</div><div style={{fontWeight:700}}>R$ {Number(current.energyCost).toFixed(2)}</div></div>
              <div style={{background:"#fce7f3",padding:12,borderRadius:8}}><div style={{fontSize:11,color:"#888"}}>Status</div><Badge color={current.status==="Concluída"?"green":"yellow"}>{current.status}</Badge></div>
            </div>
            {current.ingredients && current.ingredients.length>0 && (
              <div>
                <strong style={{fontSize:13,marginBottom:8,display:"block"}}>Ingredientes Necessários</strong>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                  <thead><tr style={{background:"#fafafa"}}><th style={{textAlign:"left",padding:"6px 8px",borderBottom:"1px solid #f0f0f0"}}>Ingrediente</th><th style={{textAlign:"left",padding:"6px 8px",borderBottom:"1px solid #f0f0f0"}}>Qtd Necessária</th></tr></thead>
                  <tbody>{current.ingredients.map((ing,i)=>(<tr key={i} style={{borderBottom:"1px solid #f5f5f5"}}><td style={{padding:"6px 8px"}}>{ing.name}</td><td style={{padding:"6px 8px"}}>{ing.needed} {ing.unit}</td></tr>))}</tbody>
                </table>
              </div>
            )}
            <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
              <Btn variant="ghost" onClick={()=>setViewModal(false)}>Fechar</Btn>
              {current.status!=="Concluída" && <Btn variant="success" onClick={()=>confirm(current)}><Check size={14}/> Confirmar Produção</Btn>}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ─── SALES ────────────────────────────────────────────────────────────────────
function Sales({ data, setData, toast }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({productId:"", client:"", qty:1, price:"", date: new Date().toISOString().split("T")[0], payment:"PIX"});

  const filtered = data.sales.filter(s =>
    s.product.toLowerCase().includes(search.toLowerCase()) ||
    s.client.toLowerCase().includes(search.toLowerCase())
  );

  const totalMonth = data.sales.filter(s=>new Date(s.date).getMonth()===new Date().getMonth()).reduce((a,s)=>a+s.total,0);

  const openAdd = () => { setEditing(null); setForm({productId:"",client:"",qty:1,price:"",date:new Date().toISOString().split("T")[0],payment:"PIX"}); setModal(true); };
  const openEdit = (row) => { setEditing(row); setForm({...row}); setModal(true); };

  const save = () => {
    const product = data.products.find(p=>p.id===Number(form.productId));
    if (!product || !form.client || !form.qty || !form.price) { toast("Preencha todos os campos","error"); return; }
    const total = Number(form.qty) * Number(form.price);
    const sale = {...form, id: editing?.id||Date.now(), product:product.name, total, qty:Number(form.qty), price:Number(form.price)};
    if (editing) {
      setData(d=>({...d,sales:d.sales.map(s=>s.id===editing.id?sale:s)}));
    } else {
      setData(d=>({...d,sales:[...d.sales,sale]}));
      // Deduct from finished stock
      setData(d=>{
        const idx = d.stockFinished.findIndex(s=>s.productId===Number(form.productId)&&s.qty>=Number(form.qty));
        if (idx>=0) {
          const newStock = [...d.stockFinished];
          newStock[idx]={...newStock[idx],qty:newStock[idx].qty-Number(form.qty)};
          return {...d,stockFinished:newStock};
        }
        return d;
      });
    }
    toast("Venda registrada!");
    setModal(false);
  };

  const del = (row) => { setData(d=>({...d,sales:d.sales.filter(s=>s.id!==row.id)})); toast("Removida."); };

  return (
    <div>
      <PageHeader title="Vendas" subtitle="Controle de pedidos e faturamento"
        action={<Btn onClick={openAdd}><Plus size={14}/> Nova Venda</Btn>}
      />
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginBottom:20}}>
        <KpiCard label="Total no Mês" value={`R$ ${totalMonth.toFixed(2)}`} icon={DollarSign} color={PRIMARY}/>
        <KpiCard label="Vendas Registradas" value={data.sales.length} icon={ShoppingCart} color="#8b5cf6"/>
        <KpiCard label="Ticket Médio" value={`R$ ${data.sales.length>0?(data.sales.reduce((a,s)=>a+s.total,0)/data.sales.length).toFixed(2):"0.00"}`} icon={TrendingUp} color="#06b6d4"/>
      </div>
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16,flexWrap:"wrap",gap:8}}>
          <SearchBar value={search} onChange={setSearch}/>
        </div>
        <Table
          cols={[
            {key:"date",label:"Data"},
            {key:"product",label:"Produto"},
            {key:"client",label:"Cliente"},
            {key:"qty",label:"Qtd"},
            {key:"price",label:"Preço Unit.",render:r=>`R$ ${Number(r.price).toFixed(2)}`},
            {key:"total",label:"Total",render:r=><strong style={{color:PRIMARY}}>R$ {Number(r.total).toFixed(2)}</strong>},
            {key:"payment",label:"Pagamento",render:r=><Badge color={r.payment==="PIX"?"green":r.payment==="Cartão"?"blue":"yellow"}>{r.payment}</Badge>},
          ]}
          rows={filtered}
          onEdit={openEdit}
          onDelete={del}
        />
      </Card>

      <Modal open={modal} onClose={()=>setModal(false)} title={editing?"Editar Venda":"Nova Venda"}>
        <Field label="Produto">
          <Select value={form.productId} onChange={e=>{
            const p=data.products.find(x=>x.id===Number(e.target.value));
            setForm(f=>({...f,productId:e.target.value,price:p?p.price:""}));
          }}>
            <option value="">Selecione...</option>
            {data.products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
        </Field>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
          <Field label="Cliente"><Input value={form.client||""} onChange={e=>setForm(f=>({...f,client:e.target.value}))}/></Field>
          <Field label="Data"><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
          <Field label="Quantidade"><Input type="number" value={form.qty||""} onChange={e=>setForm(f=>({...f,qty:e.target.value}))}/></Field>
          <Field label="Preço Unitário"><Input type="number" step="0.01" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></Field>
          <Field label="Forma de Pagamento" style={{gridColumn:"1/-1"}}>
            <Select value={form.payment||"PIX"} onChange={e=>setForm(f=>({...f,payment:e.target.value}))}><option>PIX</option><option>Cartão</option><option>Dinheiro</option><option>Transferência</option></Select>
          </Field>
        </div>
        {form.productId && form.qty && form.price && (
          <div style={{background:"#dcfce7",padding:10,borderRadius:8,marginBottom:12,fontSize:13}}>
            <strong>Total: R$ {(Number(form.qty)*Number(form.price)).toFixed(2)}</strong>
          </div>
        )}
        <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>Cancelar</Btn>
          <Btn onClick={save}>{editing?"Salvar":"Registrar Venda"}</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─── GOALS ────────────────────────────────────────────────────────────────────
function Goals({ data, setData, toast }) {
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({month:new Date().getMonth()+1, year:new Date().getFullYear(), goal:""});
  const currentYear = new Date().getFullYear();

  const yearGoals = data.goals.filter(g=>g.year===currentYear);

  const getRealized = (month, year) => {
    return data.sales.filter(s=>{
      const d=new Date(s.date);
      return d.getMonth()+1===month && d.getFullYear()===year;
    }).reduce((a,s)=>a+s.total,0);
  };

  const openAdd = () => { setEditing(null); setForm({month:new Date().getMonth()+1,year:currentYear,goal:""}); setModal(true); };
  const openEdit = (row) => { setEditing(row); setForm({...row}); setModal(true); };

  const save = () => {
    if (!form.goal) { toast("Informe o valor da meta","error"); return; }
    const entry = {...form, id:editing?.id||Date.now(), goal:Number(form.goal), month:Number(form.month), year:Number(form.year)};
    if (editing) {
      setData(d=>({...d,goals:d.goals.map(g=>g.id===editing.id?entry:g)}));
    } else {
      setData(d=>({...d,goals:[...d.goals.filter(g=>!(g.month===entry.month&&g.year===entry.year)),entry]}));
    }
    toast("Meta salva!");
    setModal(false);
  };

  const del = (row) => { setData(d=>({...d,goals:d.goals.filter(g=>g.id!==row.id)})); toast("Removida."); };

  return (
    <div>
      <PageHeader title="Metas Mensais" subtitle={`Acompanhamento de metas — ${currentYear}`}
        action={<Btn onClick={openAdd}><Plus size={14}/> Nova Meta</Btn>}
      />
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12,marginBottom:20}}>
        {MONTHS.map((m,i)=>{
          const goal = yearGoals.find(g=>g.month===i+1);
          const realized = getRealized(i+1,currentYear);
          const pct = goal ? Math.min(100,Math.round((realized/goal.goal)*100)) : 0;
          const isCurrentMonth = i+1 === new Date().getMonth()+1;
          return (
            <Card key={i} style={{border: isCurrentMonth?`2px solid ${PRIMARY}`:"1px solid #f0f0f0"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <span style={{fontWeight:600,fontSize:13,color: isCurrentMonth?PRIMARY:"#333"}}>{m}/{currentYear}</span>
                {goal && <button onClick={()=>openEdit(goal)} style={{background:"#f5f5f5",border:"none",borderRadius:6,padding:"2px 6px",cursor:"pointer",fontSize:11}}>✎</button>}
              </div>
              {goal ? (
                <>
                  <div style={{fontSize:11,color:"#888",marginBottom:4}}>Meta: R$ {Number(goal.goal).toFixed(2)}</div>
                  <div style={{fontSize:11,color:"#888",marginBottom:8}}>Realizado: R$ {realized.toFixed(2)}</div>
                  <div style={{background:"#f0f0f0",borderRadius:50,height:6,overflow:"hidden",marginBottom:4}}>
                    <div style={{background:pct>=100?"#22c55e":pct>=70?PRIMARY:"#f59e0b",height:"100%",width:`${pct}%`,borderRadius:50}}/>
                  </div>
                  <div style={{fontSize:12,fontWeight:700,color:pct>=100?"#22c55e":pct>=70?PRIMARY:"#f59e0b"}}>{pct}%</div>
                </>
              ) : (
                <div style={{fontSize:12,color:"#aaa",textAlign:"center",padding:"8px 0"}}>
                  <button onClick={openAdd} style={{background:"none",border:`1.5px dashed #ddd`,borderRadius:8,padding:"6px 12px",cursor:"pointer",color:"#aaa",fontSize:12}}>+ Definir meta</button>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <Modal open={modal} onClose={()=>setModal(false)} title={editing?"Editar Meta":"Nova Meta"}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
          <Field label="Mês">
            <Select value={form.month} onChange={e=>setForm(f=>({...f,month:Number(e.target.value)}))}>
              {MONTHS.map((m,i)=><option key={i} value={i+1}>{m}</option>)}
            </Select>
          </Field>
          <Field label="Ano"><Input type="number" value={form.year} onChange={e=>setForm(f=>({...f,year:Number(e.target.value)}))}/></Field>
          <div style={{gridColumn:"1/-1"}}>
            <Field label="Valor da Meta (R$)"><Input type="number" step="0.01" value={form.goal||""} onChange={e=>setForm(f=>({...f,goal:e.target.value}))}/></Field>
          </div>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>Cancelar</Btn>
          <Btn onClick={save}>{editing?"Salvar":"Criar Meta"}</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const MENU = [
  {id:"dashboard", label:"Dashboard", icon:LayoutDashboard},
  {id:"stock", label:"Estoque", icon:Package, children:[
    {id:"stock-raw", label:"Matéria-Prima", icon:Box},
    {id:"stock-finished", label:"Produto Acabado", icon:ShoppingBag},
  ]},
  {id:"cadastros", label:"Cadastros", icon:BookOpen},
  {id:"production", label:"Produção", icon:Factory},
  {id:"sales", label:"Vendas", icon:ShoppingCart},
  {id:"goals", label:"Metas", icon:Target},
];

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState({stock:true});
  const [toasts, setToasts] = useState([]);

  const [data, setDataRaw] = useState(() => {
    try {
      const saved = localStorage.getItem("dengo_data");
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      products: INITIAL_PRODUCTS,
      ingredients: INITIAL_INGREDIENTS,
      packaging: [],
      stockRaw: INITIAL_STOCK_RAW,
      stockFinished: INITIAL_STOCK_FINISHED,
      sales: INITIAL_SALES,
      goals: INITIAL_GOALS,
      productions: INITIAL_PRODUCTIONS,
      recipes: [],
    };
  });

  const setData = useCallback((updater) => {
    setDataRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      try { localStorage.setItem("dengo_data", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const toast = (msg, type="success") => {
    const id = Date.now();
    setToasts(t=>[...t,{id,msg,type}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3000);
  };

  const removeToast = (id) => setToasts(t=>t.filter(x=>x.id!==id));

  const navigate = (id) => {
    setPage(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const toggleMenu = (id) => setExpandedMenus(m=>({...m,[id]:!m[id]}));

  if (!loggedIn) return <LoginPage onLogin={()=>setLoggedIn(true)}/>;

  const renderPage = () => {
    const props = {data, setData, toast};
    switch(page) {
      case "dashboard": return <Dashboard {...props}/>;
      case "stock-raw": return <StockRaw {...props}/>;
      case "stock-finished": return <StockFinished {...props}/>;
      case "cadastros": return <Cadastros {...props}/>;
      case "production": return <Production {...props}/>;
      case "sales": return <Sales {...props}/>;
      case "goals": return <Goals {...props}/>;
      default: return <Dashboard {...props}/>;
    }
  };

  return (
    <div style={{display:"flex",minHeight:"100vh",background:"#f8f8fa",fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      <style>{`
        @keyframes slideIn { from{transform:translateX(20px);opacity:0} to{transform:translateX(0);opacity:1} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #f1f1f1; } ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
      `}</style>

      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 240 : 0, minWidth: sidebarOpen ? 240 : 0,
        background:"white", borderRight:"1px solid #f0f0f0",
        transition:"width 0.25s,min-width 0.25s", overflow:"hidden",
        display:"flex", flexDirection:"column", position:"sticky", top:0, height:"100vh",
        boxShadow:"2px 0 8px rgba(0,0,0,0.04)"
      }}>
        <div style={{padding:"20px 16px",borderBottom:"1px solid #f5f5f5"}}>
          <DengoLogo size="md"/>
        </div>
        <nav style={{flex:1,padding:"12px 8px",overflowY:"auto"}}>
          {MENU.map(item=>(
            <div key={item.id}>
              <button onClick={()=>item.children?toggleMenu(item.id):navigate(item.id)} style={{
                width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",
                padding:"9px 12px",borderRadius:10,border:"none",background:page===item.id?`${PRIMARY}15`:"transparent",
                color:page===item.id?PRIMARY:"#555",cursor:"pointer",fontSize:13,fontWeight:page===item.id?700:500,
                marginBottom:2
              }}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <item.icon size={16} color={page===item.id?PRIMARY:"#888"}/>
                  <span style={{whiteSpace:"nowrap"}}>{item.label}</span>
                </div>
                {item.children && (expandedMenus[item.id]?<ChevronDown size={14} color="#aaa"/>:<ChevronRight size={14} color="#aaa"/>)}
              </button>
              {item.children && expandedMenus[item.id] && (
                <div style={{marginLeft:16,paddingLeft:8,borderLeft:`2px solid #f0f0f0`,marginBottom:4}}>
                  {item.children.map(child=>(
                    <button key={child.id} onClick={()=>navigate(child.id)} style={{
                      width:"100%",display:"flex",alignItems:"center",gap:8,
                      padding:"7px 10px",borderRadius:8,border:"none",
                      background:page===child.id?`${PRIMARY}12`:"transparent",
                      color:page===child.id?PRIMARY:"#666",cursor:"pointer",fontSize:12,fontWeight:page===child.id?600:400,marginBottom:2
                    }}>
                      <child.icon size={14} color={page===child.id?PRIMARY:"#aaa"}/>
                      <span style={{whiteSpace:"nowrap"}}>{child.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div style={{padding:"12px 8px",borderTop:"1px solid #f5f5f5"}}>
          <button onClick={()=>setLoggedIn(false)} style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:"9px 12px",borderRadius:10,border:"none",background:"transparent",color:"#888",cursor:"pointer",fontSize:13}}>
            <LogOut size={15}/> Sair
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
        {/* Header */}
        <div style={{background:"white",borderBottom:"1px solid #f0f0f0",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setSidebarOpen(s=>!s)} style={{background:"#f5f5f5",border:"none",borderRadius:8,padding:"6px 8px",cursor:"pointer",display:"flex"}}>
              <Menu size={18} color="#555"/>
            </button>
            <div style={{fontSize:13,color:"#888"}}>
              {MENU.flatMap(m=>[m,...(m.children||[])]).find(m=>m.id===page)?.label}
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"#f5f5f5",borderRadius:8,padding:"6px 12px",fontSize:12,color:"#666"}}>
              {new Date().toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"short"})}
            </div>
            <div style={{width:32,height:32,borderRadius:"50%",background:PRIMARY,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:13,fontWeight:"bold"}}>R</div>
          </div>
        </div>

        {/* Content */}
        <div style={{flex:1,padding:24,overflowY:"auto"}}>
          {renderPage()}
        </div>
      </div>

      <Toast toasts={toasts} remove={removeToast}/>
    </div>
  );
}
