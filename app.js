import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cfg = window.APP_CONFIG || {};
const valid = cfg.supabaseUrl?.startsWith("https://") &&
  cfg.supabaseAnonKey && !cfg.supabaseAnonKey.includes("TEMPEL_");
const $ = (id) => document.getElementById(id);
const setMsg = (id, msg) => { $(id).textContent = msg; };
let supabase = null, currentUser = null;

if (valid) supabase = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
else setMsg("loginMsg", "Konfigurasi belum lengkap. Isi Project URL dan Publishable Key di config.js.");

function showApp(user) {
  currentUser = user;
  $("login").classList.toggle("hidden", !!user);
  $("app").classList.toggle("hidden", !user);
  if (user) $("userEmail").textContent = user.email || "Administrator";
}
if (supabase) {
  supabase.auth.getSession().then(({data}) => showApp(data.session?.user || null));
  supabase.auth.onAuthStateChange((_event, session) => showApp(session?.user || null));
}
$("loginBtn").addEventListener("click", async () => {
  if (!supabase) return setMsg("loginMsg", "Konfigurasi Supabase belum benar. Periksa config.js.");
  const {error} = await supabase.auth.signInWithPassword({email:$("email").value.trim(),password:$("password").value});
  setMsg("loginMsg", error ? error.message : "Berhasil masuk.");
});
$("logoutBtn").addEventListener("click", async () => { await supabase.auth.signOut(); });
document.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(s => s.classList.add("hidden"));
  $(btn.dataset.tab).classList.remove("hidden");
  if (btn.dataset.tab === "records") loadRecords();
}));
$("uDate").value = new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16);
$("mDate").value = new Date().toISOString().slice(0,10);
$("gDate").value = $("uDate").value;

async function save(table, payload, msgId) {
  if (!supabase || !currentUser) return setMsg(msgId, "Silakan masuk terlebih dahulu.");
  const {error} = await supabase.from(table).insert({...payload, user_id:currentUser.id});
  setMsg(msgId, error ? "Gagal menyimpan: " + error.message : "Berhasil disimpan ke cloud.");
}
$("saveUtility").addEventListener("click", () => save("utility_readings", {
  recorded_at:new Date($("uDate").value).toISOString(), meter_type:$("uType").value,
  meter_value:Number($("uValue").value), notes:$("uNote").value
}, "uMsg"));
$("saveMaintenance").addEventListener("click", () => save("maintenance_logs", {
  work_date:$("mDate").value, asset:$("mAsset").value, status:$("mStatus").value,
  description:$("mDesc").value, action_taken:$("mAction").value
}, "mMsg"));
$("saveGenerator").addEventListener("click", () => save("generator_logs", {
  recorded_at:new Date($("gDate").value).toISOString(),
  hour_meter:$("gHour").value===""?null:Number($("gHour").value),
  fuel_percent:$("gFuel").value===""?null:Number($("gFuel").value),
  load_percent:$("gLoad").value===""?null:Number($("gLoad").value), notes:$("gNote").value
}, "gMsg"));

async function loadRecords() {
  if (!supabase || !currentUser) return;
  const specs = [
    ["utility_readings","Catatan meter", "recorded_at", ["meter_type","meter_value","notes"]],
    ["maintenance_logs","Maintenance", "work_date", ["asset","status","description"]],
    ["generator_logs","Genset", "recorded_at", ["hour_meter","fuel_percent","load_percent","notes"]]
  ];
  let html = "";
  for (const [table,title,dateField,fields] of specs) {
    const {data,error} = await supabase.from(table).select("*").order(dateField,{ascending:false}).limit(10);
    html += `<h3>${title}</h3>`;
    if (error) { html += `<p>${error.message}</p>`; continue; }
    html += data?.length ? "<table><tbody>" + data.map(row =>
      `<tr><td>${row[dateField] || ""}</td><td>${fields.map(f=>row[f] ?? "").join(" · ")}</td></tr>`
    ).join("") + "</tbody></table>" : "<p>Belum ada data.</p>";
  }
  $("recordsContent").innerHTML = html;
}
$("refreshBtn").addEventListener("click", loadRecords);
