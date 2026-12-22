require("dotenv").config();
const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");
const webpush = require("web-push");
const VAPID_PUBLIC_KEY = (process.env.VAPID_PUBLIC_KEY || "").trim();
const VAPID_PRIVATE_KEY = (process.env.VAPID_PRIVATE_KEY || "").trim();
const VAPID_SUBJECT = (process.env.VAPID_SUBJECT || "mailto:admin@example.com").trim();
if (VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY) webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

const app = express();
const PORT = Number(process.env.PORT || 3000);
const BOT_TOKEN = (process.env.BOT_TOKEN || "").trim();
const ADMIN_CHAT_ID = (process.env.ADMIN_CHAT_ID || "5403046064").trim();
const ADMIN_PASSWORD = (process.env.ADMIN_PASSWORD || "").trim();
const SESSION_SECRET = (process.env.SESSION_SECRET || "").trim();
const DATA_DIR = path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const UPLOAD_DIR = path.join(__dirname, "uploads");
const SESSION_COOKIE = "el_azyk_admin";
const COURIER_COOKIE = "el_azyk_courier";
const SESSION_TTL = 8 * 60 * 60 * 1000;
const BUCKET = "product-images";

const SUPABASE_URL = (process.env.SUPABASE_URL || "").trim();
const SUPABASE_SECRET_KEY = (process.env.SUPABASE_SECRET_KEY || "").trim();
const supabase = SUPABASE_URL && SUPABASE_SECRET_KEY
  ? createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

app.disable("x-powered-by");
app.use(express.json({ limit: "12mb" }));

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
}
function localOrders() { return readJson(ORDERS_FILE, []); }
function localProducts() { return readJson(PRODUCTS_FILE, []); }
function localSettings() { return readJson(SETTINGS_FILE, { freeFrom: 3000, fee: 150, newArrivalDays: 2, newArrivalCount: 3, newArrivalInterval: 5, newArrivalSize: "large", loyaltyPercent: 2 }); }
function writeLocal(file, value) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), "utf8");
  fs.renameSync(tmp, file);
}
async function readOrders() {
  if (!supabase) return localOrders();
  const { data, error } = await supabase.from("orders").select("data").order("created_at", { ascending: false }).limit(5000);
  if (error) throw error;
  return (data || []).map(row => row.data);
}
async function readProducts() {
  if (!supabase) return localProducts();
  const { data, error } = await supabase.from("products").select("data").order("updated_at", { ascending: false }).limit(2000);
  if (error) throw error;
  return (data || []).map(row => row.data);
}
async function readSettings() {
  if (!supabase) return localSettings();
  const { data, error } = await supabase.from("settings").select("data").eq("id", 1).maybeSingle();
  if (error) throw error;
  return data?.data || { freeFrom: 3000, fee: 150, newArrivalDays: 2, newArrivalCount: 3, newArrivalInterval: 5, newArrivalSize: "large", loyaltyPercent: 2 };
}
async function writeProducts(products) {
  if (!supabase) return writeLocal(PRODUCTS_FILE, products);
  const { error: deleteError } = await supabase.from("products").delete().neq("id", "__none__");
  if (deleteError) throw deleteError;
  if (products.length) {
    const rows = products.map(p => ({ id: String(p.id), data: p, updated_at: new Date().toISOString() }));
    const { error } = await supabase.from("products").insert(rows);
    if (error) throw error;
  }
}
async function writeSettings(settings) {
  if (!supabase) return writeLocal(SETTINGS_FILE, settings);
  const { error } = await supabase.from("settings").upsert({ id: 1, data: settings, updated_at: new Date().toISOString() });
  if (error) throw error;
}
async function saveOrder(order) {
  if (!supabase) {
    const all = localOrders();
    all.unshift(order);
    return writeLocal(ORDERS_FILE, all);
  }
  const { error } = await supabase.from("orders").insert({ id: String(order.id), data: order });
  if (error) throw error;
}
async function migrateLocalData() {
  if (!supabase) return;
  const [p, o, s] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("settings").select("id").eq("id", 1).maybeSingle()
  ]);
  if (p.error) throw p.error;
  if (o.error) throw o.error;
  if (s.error) throw s.error;
  const products = localProducts();
  if ((p.count || 0) === 0 && products.length) {
    const { error } = await supabase.from("products").insert(products.map(x => ({ id: String(x.id), data: x })));
    if (error) throw error;
    console.log("SUPABASE_MIGRATED_PRODUCTS:", products.length);
  }
  const orders = localOrders();
  if ((o.count || 0) === 0 && orders.length) {
    const { error } = await supabase.from("orders").insert(orders.map(x => ({ id: String(x.id || `EA-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`), data: x })));
    if (error) throw error;
    console.log("SUPABASE_MIGRATED_ORDERS:", orders.length);
  }
  if (!s.data) {
    const { error } = await supabase.from("settings").insert({ id: 1, data: localSettings() });
    if (error) throw error;
  }
}
async function telegram(method, payload = {}) {
  if (!BOT_TOKEN) throw new Error("BOT_TOKEN йўқ.");
  const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(`Telegram ${result.error_code || response.status}: ${result.description || "Unknown error"}`);
  return result.result;
}
function formatOrder(o) {
  const lines = o.items.map((x, i) => `${i + 1}. ${x.name} × ${x.qty} = ${Number(x.price || 0) * Number(x.qty || 0)} сом`);
  return ["🛒 ЯҢЫ ЗАКАЗ — ЭЛ АЗЫК", `🆔 ${o.id}`, `👤 Аты: ${o.name}`, `📞 Телефон: ${o.phone}`, `📍 Дарек: ${o.address}`, "", ...o.items.map((x,i)=>`${i+1}. ${x.name} × ${x.qty} = ${Number(x.price||0)*Number(x.qty||0)} сом${x.image?`\n🖼 ${x.image}`:""}`), "", `🚚 Жеткирүү: ${Number(o.delivery || 0)} сом`, `💰 ЖАЛПЫ: ${Number(o.total || 0)} сом`, `💱 Валюта: ${o.currency || "KGS"}`, o.comment ? `📝 Кошумча: ${o.comment}` : ""].filter(Boolean).join("\n");
}
function safeEqual(a, b) {
  const aa = Buffer.from(String(a)), bb = Buffer.from(String(b));
  return aa.length === bb.length && crypto.timingSafeEqual(aa, bb);
}
function sign(value) { return crypto.createHmac("sha256", SESSION_SECRET).update(value).digest("hex"); }
function makeSession() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_TTL, nonce: crypto.randomBytes(12).toString("hex") })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
function validSession(token) {
  if (!token || !ADMIN_PASSWORD || !SESSION_SECRET) return false;
  const parts = token.split(".");
  if (parts.length !== 2 || !safeEqual(sign(parts[0]), parts[1])) return false;
  try { return JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8")).exp > Date.now(); }
  catch { return false; }
}
function makeRoleSession(role, extra = {}) {
  const payload = Buffer.from(JSON.stringify({ role, ...extra, exp: Date.now() + SESSION_TTL, nonce: crypto.randomBytes(12).toString("hex") })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
function readRoleSession(token, role) {
  if (!token || !SESSION_SECRET) return null;
  const parts = token.split(".");
  if (parts.length !== 2 || !safeEqual(sign(parts[0]), parts[1])) return null;
  try {
    const data = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    return data.role === role && data.exp > Date.now() ? data : null;
  } catch { return null; }
}
function getCookie(req, name) {
  for (const part of (req.headers.cookie || "").split(";")) {
    const [key, ...value] = part.trim().split("=");
    if (key === name) return decodeURIComponent(value.join("="));
  }
  return "";
}
function requireAdmin(req, res, next) {
  if (validSession(getCookie(req, SESSION_COOKIE))) return next();
  return res.status(401).json({ ok: false, error: "Администратор сифатида кириш керак." });
}
function requireCourier(req, res, next) {
  const session = readRoleSession(getCookie(req, COURIER_COOKIE), "courier");
  if (!session?.courierId) return res.status(401).json({ ok: false, error: "Курьер сифатида қайта киринг." });
  req.courierSession = session;
  next();
}
function publicSettings(settings) {
  const { couriers, primaryCourierId, ...safe } = settings || {};
  return safe;
}
async function updateOrderById(orderId, updater) {
  if (supabase) {
    const { data, error } = await supabase.from("orders").select("data").eq("id", String(orderId)).maybeSingle();
    if (error) throw error;
    if (!data) return null;
    const updated = updater(data.data || {});
    if (!updated) return null;
    const { error: updateError } = await supabase.from("orders").update({ data: updated }).eq("id", String(orderId));
    if (updateError) throw updateError;
    return updated;
  }
  const all = localOrders();
  const index = all.findIndex(order => String(order.id) === String(orderId));
  if (index < 0) return null;
  const updated = updater(all[index]);
  if (!updated) return null;
  all[index] = updated;
  writeLocal(ORDERS_FILE, all);
  return all[index];
}
async function sendCourierPush(courierId, order) {
  if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) return { sent: 0, configured: false, error: "VAPID калитлари созланмаган." };
  const settings = await readSettings();
  const subscriptions = settings.courierPushSubscriptions || {};
  const list = Array.isArray(subscriptions[courierId]) ? subscriptions[courierId] : [];
  if (!list.length) return { sent: 0, configured: true, subscriptions: 0, error: "Бу курьер учун Push обуна топилмади." };
  const payload = JSON.stringify({ title: "ЭЛ АЗЫК — янги буюртма", body: `Буюртма ${order.id || ""} · ${order.name || ""} · ${Number(order.total || 0)} сом`, url: "/courier/", tag: String(order.id || "curer-ars-order"), sentAt: new Date().toISOString() });
  let sent = 0; const keep = []; const failures = [];
  for (const subscription of list) {
    try {
      const result = await webpush.sendNotification(subscription, payload, { TTL: 60 * 60, urgency: "high" });
      sent++; keep.push(subscription);
      console.log("COURIER_PUSH_ACCEPTED:", JSON.stringify({ courierId, statusCode: result?.statusCode || 201, endpoint: String(subscription.endpoint || "").slice(0, 90) }));
    } catch (err) {
      const detail = { statusCode: err.statusCode || 0, message: String(err.message || "Push provider error"), body: String(err.body || "").slice(0, 300) };
      failures.push(detail);
      console.error("COURIER_PUSH_FAILED:", JSON.stringify({ courierId, ...detail }));
      if (err.statusCode !== 404 && err.statusCode !== 410) keep.push(subscription);
    }
  }
  subscriptions[courierId] = keep;
  await writeSettings({ ...settings, courierPushSubscriptions: subscriptions });
  return { sent, configured: true, subscriptions: list.length, failures };
}
function cleanCourier(c) {
  return { id: c.id, name: c.name, phone: c.phone || "", active: c.active !== false, available: c.available !== false, payMode: c.payMode === "percent" ? "percent" : "fixed", payRate: Math.max(0, Number(c.payRate) || 0), monthlySalary: Math.max(0, Number(c.monthlySalary) || 0) };
}
// Anonymous live visitor presence (no names, phone numbers, or IP addresses stored).
const liveVisitors = new Map();
const VISITOR_TTL_MS = 90 * 1000;
app.post("/api/visitor/heartbeat", (req, res) => {
  const id = String(req.body?.id || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  if (id.length < 12) return res.status(400).json({ ok: false, error: "Visitor ID invalid" });
  const page = String(req.body?.page || "/").slice(0, 120);
  const language = ["uz", "ru", "ky", "en"].includes(req.body?.language) ? req.body.language : "unknown";
  const device = req.body?.device === "mobile" ? "mobile" : "desktop";
  liveVisitors.set(id, { id, page, language, device, lastSeen: Date.now() });
  res.setHeader("Cache-Control", "no-store");
  res.json({ ok: true });
});
app.get("/api/admin/online-visitors", requireAdmin, (_req, res) => {
  const now = Date.now();
  for (const [id, visitor] of liveVisitors) if (now - visitor.lastSeen > VISITOR_TTL_MS) liveVisitors.delete(id);
  const visitors = [...liveVisitors.values()].sort((a, b) => b.lastSeen - a.lastSeen).map(v => ({
    id: v.id.slice(0, 8), page: v.page, language: v.language, device: v.device,
    lastSeenSeconds: Math.max(0, Math.floor((now - v.lastSeen) / 1000))
  }));
  res.setHeader("Cache-Control", "no-store");
  res.json({ ok: true, count: visitors.length, mobile: visitors.filter(v => v.device === "mobile").length,
    desktop: visitors.filter(v => v.device === "desktop").length, visitors });
});

const loginAttempts = new Map();
app.post("/api/admin/login", (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown", now = Date.now();
  const state = loginAttempts.get(ip) || { count: 0, until: 0 };
  if (state.until > now) return res.status(429).json({ ok: false, error: "Кўп уриниш бўлди. Бироздан кейин қайта урининг." });
  if (!ADMIN_PASSWORD || !SESSION_SECRET) return res.status(503).json({ ok: false, error: "Серверда админ хавфсизлик созламалари йўқ." });
  if (!safeEqual(req.body?.password || "", ADMIN_PASSWORD)) {
    state.count++;
    if (state.count >= 5) { state.count = 0; state.until = now + 10 * 60 * 1000; }
    loginAttempts.set(ip, state);
    return res.status(401).json({ ok: false, error: "Пароль нотўғри." });
  }
  loginAttempts.delete(ip);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader("Set-Cookie", `${SESSION_COOKIE}=${encodeURIComponent(makeSession())}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL / 1000}${secure}`);
  res.json({ ok: true });
});
app.get("/api/admin/session", (req, res) => res.json({ ok: validSession(getCookie(req, SESSION_COOKIE)) }));
app.post("/api/admin/logout", (req, res) => {
  res.setHeader("Set-Cookie", `${SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  res.json({ ok: true });
});

app.get("/", (_req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/index.html", (_req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/grocery-basket.png", (_req, res) => res.sendFile(path.join(__dirname, "grocery-basket.png")));
app.get("/style.css", (_req, res) => res.sendFile(path.join(__dirname, "style.css")));
app.get("/app.js", (_req, res) => res.sendFile(path.join(__dirname, "app.js")));
app.get("/manifest.webmanifest", (_req, res) => { res.type("application/manifest+json").sendFile(path.join(__dirname, "manifest.webmanifest")); });
app.get("/sw.js", (_req, res) => { res.setHeader("Service-Worker-Allowed", "/"); res.setHeader("Cache-Control", "no-cache"); res.sendFile(path.join(__dirname, "sw.js")); });
app.get("/pwa-install.js", (_req, res) => res.sendFile(path.join(__dirname, "pwa-install.js")));
app.get("/icons/:icon", (req, res) => {
  if (!["icon-192.png", "icon-512.png", "el-azyk-logo.svg", "courier-icon-192.png", "courier-icon-512.png"].includes(req.params.icon)) return res.sendStatus(404);
  if (req.params.icon.endsWith(".svg")) res.type("image/svg+xml");
  res.sendFile(path.join(__dirname, req.params.icon));
});
// Courier cabinet pages and browser assets
app.get("/courier", (_req, res) => res.sendFile(path.join(__dirname, "courier.html")));
app.get("/courier.html", (_req, res) => res.sendFile(path.join(__dirname, "courier.html")));
app.get("/courier.webmanifest", (_req, res) => { res.setHeader("Cache-Control", "no-cache"); res.type("application/manifest+json").sendFile(path.join(__dirname, "courier.webmanifest")); });
app.get("/courier/", (_req, res) => res.sendFile(path.join(__dirname, "courier.html")));
app.get("/courier.css", (_req, res) => res.sendFile(path.join(__dirname, "courier.css")));
app.get("/courier.js", (_req, res) => res.sendFile(path.join(__dirname, "courier.js")));
app.get("/courier-sw.js", (_req, res) => { res.setHeader("Service-Worker-Allowed", "/courier/"); res.setHeader("Cache-Control", "no-cache"); res.type("application/javascript").sendFile(path.join(__dirname, "courier-sw.js")); });
app.use("/uploads", express.static(UPLOAD_DIR, { dotfiles: "deny", index: false, fallthrough: false }));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "EL AZYK", storage: supabase ? "supabase" : "local-file", telegramConfigured: Boolean(BOT_TOKEN) }));
app.get("/api/telegram-test", requireAdmin, async (_req, res) => {
  try {
    const sent = await telegram("sendMessage", { chat_id: ADMIN_CHAT_ID, text: "✅ EL AZYK: Telegram алоқа тести муваффақиятли." });
    console.log("TELEGRAM_TEST_OK:", sent.message_id);
    res.json({ ok: true, telegramSent: true, message: "Тест хабари Telegram'га юборилди." });
  } catch (e) {
    console.error("TELEGRAM_TEST_FAILED:", e.message);
    res.status(502).json({ ok: false, telegramSent: false, error: e.message });
  }
});
app.get("/api/products", async (_req, res) => {
  try { res.json({ ok: true, products: await readProducts() }); }
  catch (e) { console.error("PRODUCTS_READ_FAILED:", e.message); res.status(500).json({ ok: false, error: "Маҳсулотларни ўқиб бўлмади." }); }
});
app.get("/api/settings", async (_req, res) => {
  try { res.json({ ok: true, settings: publicSettings(await readSettings()) }); }
  catch (e) { console.error("SETTINGS_READ_FAILED:", e.message); res.status(500).json({ ok: false, error: "Созламаларни ўқиб бўлмади." }); }
});
app.post("/api/settings", requireAdmin, async (req, res) => {
  const s = req.body?.settings;
  if (!s || !Number.isFinite(Number(s.freeFrom)) || !Number.isFinite(Number(s.fee)) || Number(s.freeFrom) < 0 || Number(s.fee) < 0)
    return res.status(400).json({ ok: false, error: "Созламалар нотўғри." });
  const days = Number(s.newArrivalDays ?? 2), count = Number(s.newArrivalCount ?? 3), interval = Number(s.newArrivalInterval ?? 3);
  const size = s.newArrivalSize === "normal" ? "normal" : "large";
  const newArrivalProductIds = Array.isArray(s.newArrivalProductIds) ? s.newArrivalProductIds.map(x => String(x).slice(0,100)).slice(0,2000) : null;
  if (![1,2,3].includes(days) || ![3,5,10].includes(count) || ![3,5,8].includes(interval))
    return res.status(400).json({ ok: false, error: "Баннер созламалари нотўғри." });
  const adTitle = String(s.adTitle ?? "Акциялар ва янги таклифлар").slice(0,120);
  const adText = String(s.adText ?? "Чегирмали маҳсулотларни шу ердан топинг.").slice(0,300);
  const adImage = String(s.adImage ?? "").slice(0,2000);
  const adButton = String(s.adButton ?? "Ҳозир харид қилиш").slice(0,50);
  const adLink = String(s.adLink ?? "#catalog").slice(0,500);
  const adEnabled = s.adEnabled !== false;
  if (adImage && !/^(https?:\/\/)/i.test(adImage)) return res.status(400).json({ ok: false, error: "Реклама расми URL манзили нотўғри." });
  if (adLink && !/^(https?:\/\/|#)/i.test(adLink)) return res.status(400).json({ ok: false, error: "Реклама ҳаволаси нотўғри." });
  const shopOpenTime = String(s.shopOpenTime || "08:00").slice(0,5);
  const shopCloseTime = String(s.shopCloseTime || "22:00").slice(0,5);
  const shopClosed = s.shopClosed === true;
  const shopAddress = String(s.shopAddress || "").trim().slice(0,240);
  const shopMapUrl = String(s.shopMapUrl || "").trim().slice(0,1000);
  const shopGallery = Array.isArray(s.shopGallery) ? s.shopGallery.filter(x => typeof x === "string" && /^https?:\/\//i.test(x)).slice(0,12) : [];
  const shopVideoUrl = String(s.shopVideoUrl || "").trim().slice(0,1000);
  const loyaltyPercent = Math.max(0, Math.min(20, Number(s.loyaltyPercent) || 0));
  if (shopVideoUrl && !/^https?:\/\//i.test(shopVideoUrl)) return res.status(400).json({ok:false,error:"Видео ҳаволаси нотўғри."});
  const validTime = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
  if (!validTime(shopOpenTime) || !validTime(shopCloseTime)) return res.status(400).json({ ok:false, error:"Иш вақти нотўғри киритилган." });
  if (shopMapUrl && !/^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(shopMapUrl)) return res.status(400).json({ ok:false, error:"Google Maps ҳаволаси нотўғри." });
  try { const current = await readSettings(); await writeSettings({ ...current, freeFrom: Number(s.freeFrom), fee: Number(s.fee), newArrivalDays: days, newArrivalCount: count, newArrivalInterval: interval, newArrivalSize: size, newArrivalProductIds, adEnabled, adTitle, adText, adImage, adButton, adLink, shopOpenTime, shopCloseTime, shopClosed, shopAddress, shopMapUrl, shopGallery, shopVideoUrl, loyaltyPercent }); res.json({ ok: true }); }
  catch (e) { console.error("SETTINGS_SAVE_FAILED:", e.message); res.status(500).json({ ok: false, error: "Созламалар сақланмади." }); }
});
app.post("/api/products", requireAdmin, async (req, res) => {
  const products = req.body?.products;
  if (!Array.isArray(products)) return res.status(400).json({ ok: false, error: "Маҳсулотлар рўйхати нотўғри." });
  if (products.length > 2000) return res.status(413).json({ ok: false, error: "Товарлар сони жуда кўп." });
  try { await writeProducts(products); res.json({ ok: true, count: products.length }); }
  catch (e) { console.error("PRODUCTS_SAVE_FAILED:", e.message); res.status(500).json({ ok: false, error: "Маҳсулотларни сақлаб бўлмади." }); }
});
// Courier accounts are stored privately inside the server-side settings record.
app.get("/api/admin/couriers", requireAdmin, async (_req, res) => {
  try {
    const settings = await readSettings();
    res.json({ ok: true, couriers: (settings.couriers || []).map(cleanCourier), primaryCourierId: settings.primaryCourierId || (settings.couriers || []).find(c => c.active !== false)?.id || null });
  } catch (e) { console.error("COURIERS_READ_FAILED:", e.message); res.status(500).json({ ok: false, error: "Курьерлар рўйхатини ўқиб бўлмади." }); }
});
app.post("/api/admin/couriers", requireAdmin, async (req, res) => {
  const name = String(req.body?.name || "").trim().slice(0, 100);
  const phone = String(req.body?.phone || "").trim().slice(0, 40);
  const password = String(req.body?.password || "");
  const payMode = req.body?.payMode === "percent" ? "percent" : "fixed";
  const payRate = Math.max(0, Number(req.body?.payRate) || 0);
  const monthlySalary = Number(req.body?.monthlySalary ?? 0);
  if (!Number.isFinite(monthlySalary) || monthlySalary < 0 || monthlySalary > 100000000) return res.status(400).json({ ok:false, error:"Ойлик маош миқдори нотўғри." });
  if (!name || password.length < 8 || password.length > 200)
    return res.status(400).json({ ok: false, error: "Курьер исми ва камида 8 белгили пароль керак." });
  try {
    const settings = await readSettings();
    const couriers = Array.isArray(settings.couriers) ? settings.couriers : [];
    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = crypto.scryptSync(password, salt, 64).toString("hex");
    const courier = { id: crypto.randomUUID(), name, phone, active: true, payMode, payRate, monthlySalary, salt, passwordHash, createdAt: new Date().toISOString() };
    couriers.push(courier);
    await writeSettings({ ...settings, couriers });
    res.status(201).json({ ok: true, courier: cleanCourier(courier) });
  } catch (e) { console.error("COURIER_CREATE_FAILED:", e.message); res.status(500).json({ ok: false, error: "Курьерни сақлаб бўлмади." }); }
});
app.patch("/api/admin/couriers/:id", requireAdmin, async (req, res) => {
  try {
    const settings = await readSettings();
    const couriers = Array.isArray(settings.couriers) ? settings.couriers : [];
    const courier = couriers.find(c => c.id === req.params.id);
    if (!courier) return res.status(404).json({ ok: false, error: "Курьер топилмади." });
    if (typeof req.body?.active === "boolean") courier.active = req.body.active;
     if (req.body?.monthlySalary !== undefined) { const salary = Number(req.body.monthlySalary); if (!Number.isFinite(salary) || salary < 0 || salary > 100000000) return res.status(400).json({ ok:false, error:"Ойлик маош миқдори нотўғри." }); courier.monthlySalary = salary; }
     if (req.body?.payMode !== undefined || req.body?.payRate !== undefined) {
       const mode = req.body?.payMode === undefined ? (courier.payMode === "percent" ? "percent" : "fixed") : (req.body.payMode === "percent" ? "percent" : "fixed");
       const rate = Number(req.body?.payRate ?? courier.payRate ?? 0);
       if (!Number.isFinite(rate) || rate < 0 || rate > (mode === "percent" ? 100 : 1000000)) return res.status(400).json({ ok:false, error:"Курьер ҳақи миқдори нотўғри." });
       courier.payMode = mode; courier.payRate = rate;
     }
    if (req.body?.primary === true) settings.primaryCourierId = courier.id;
    if (req.body?.primary === false && settings.primaryCourierId === courier.id) delete settings.primaryCourierId;
    if (req.body?.password) {
      const password = String(req.body.password);
      if (password.length < 8 || password.length > 200) return res.status(400).json({ ok: false, error: "Янги пароль камида 8 белгидан иборат бўлсин." });
      courier.salt = crypto.randomBytes(16).toString("hex");
      courier.passwordHash = crypto.scryptSync(password, courier.salt, 64).toString("hex");
    }
    await writeSettings({ ...settings, couriers });
    res.json({ ok: true, courier: cleanCourier(courier), primaryCourierId: settings.primaryCourierId || null });
  } catch (e) { console.error("COURIER_UPDATE_FAILED:", e.message); res.status(500).json({ ok: false, error: "Курьер маълумоти сақланмади." }); }
});
app.post("/api/courier/login", async (req, res) => {
  const login = String(req.body?.login || "").trim();
  const password = String(req.body?.password || "");
  if (!login || !password) return res.status(400).json({ ok: false, error: "Телефон ва парольни киритинг." });
  try {
    const settings = await readSettings();
    const couriers = Array.isArray(settings.couriers) ? settings.couriers : [];
    const courier = couriers.find(c => c.active !== false && (c.phone === login || c.id === login));
    if (!courier) return res.status(401).json({ ok: false, error: "Кириш маълумотлари нотўғри." });
    const hash = crypto.scryptSync(password, courier.salt, 64).toString("hex");
    if (!safeEqual(hash, courier.passwordHash)) return res.status(401).json({ ok: false, error: "Кириш маълумотлари нотўғри." });
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    const token = makeRoleSession("courier", { courierId: courier.id, name: courier.name });
    res.setHeader("Set-Cookie", `${COURIER_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL / 1000}${secure}`);
    res.json({ ok: true, courier: cleanCourier(courier) });
  } catch (e) { console.error("COURIER_LOGIN_FAILED:", e.message); res.status(500).json({ ok: false, error: "Киришда сервер хатоси." }); }
});
app.get("/api/courier/session", requireCourier, async (req, res) => {
  try { const settings = await readSettings(); const c = (settings.couriers || []).find(x => x.id === req.courierSession.courierId); if (!c || c.active === false) return res.status(401).json({ ok:false, error:"Курьер фаол эмас." }); res.json({ ok:true, courier: cleanCourier(c) }); }
  catch (e) { res.status(500).json({ ok:false, error:"Курьер ҳолатини ўқиб бўлмади." }); }
});
app.post("/api/courier/availability", requireCourier, async (req, res) => {
  if (typeof req.body?.available !== "boolean") return res.status(400).json({ok:false,error:"Ҳолат нотўғри."});
  try { const settings = await readSettings(); const couriers = Array.isArray(settings.couriers) ? settings.couriers : []; const c = couriers.find(x => x.id === req.courierSession.courierId); if (!c || c.active === false) return res.status(404).json({ok:false,error:"Курьер топилмади."}); c.available = req.body.available; await writeSettings({...settings,couriers}); res.json({ok:true,courier:cleanCourier(c)}); }
  catch(e) { console.error("COURIER_AVAILABILITY_FAILED:",e.message); res.status(500).json({ok:false,error:"Ҳолат сақланмади."}); }
});
app.get("/api/courier/push-key", requireCourier, (_req, res) => {
  if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) return res.status(503).json({ ok:false, error:"Серверда Push калитлари созланмаган." });
  res.json({ ok:true, publicKey: VAPID_PUBLIC_KEY });
});
app.post("/api/courier/push-subscription", requireCourier, async (req, res) => {
  const sub = req.body?.subscription;
  if (!sub || !sub.endpoint || !sub.keys?.p256dh || !sub.keys?.auth) return res.status(400).json({ok:false,error:"Push обуна маълумоти нотўғри."});
  try {
    const settings = await readSettings(); const all = settings.courierPushSubscriptions || {};
    const list = Array.isArray(all[req.courierSession.courierId]) ? all[req.courierSession.courierId] : [];
    all[req.courierSession.courierId] = [...list.filter(x => x.endpoint !== sub.endpoint), sub];
    await writeSettings({ ...settings, courierPushSubscriptions: all });
    res.json({ok:true});
  } catch(e) { console.error("COURIER_PUSH_SUBSCRIBE_FAILED:",e.message); res.status(500).json({ok:false,error:"Push обуна сақланмади."}); }
});
app.post("/api/courier/push-test", requireCourier, async (req, res) => {
  try {
    const courierId = req.courierSession.courierId;
    const result = await sendCourierPush(courierId, { id: "TEST-" + Date.now(), name: "Push синови", total: 0 });
    console.log("COURIER_PUSH_TEST_RESULT:", JSON.stringify({ courierId, ...result }));
    if (!result.sent) return res.status(502).json({ ok: false, error: result.error || "Push провайдер хабарни қабул қилмади.", result });
    res.json({ ok: true, result, message: "Push провайдер хабарни қабул қилди. Бу телефонга етказилганини кафолатламайди." });
  } catch (e) {
    console.error("COURIER_PUSH_TEST_FAILED:", e.stack || e.message);
    res.status(500).json({ ok: false, error: "Push тестида сервер хатоси: " + (e.message || "unknown") });
  }
});
app.post("/api/courier/logout", (_req, res) => {
  res.setHeader("Set-Cookie", `${COURIER_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  res.json({ ok: true });
});
app.get("/api/courier/orders", requireCourier, async (req, res) => {
  try {
    const all = await readOrders();
    const orders = all.filter(o => String(o.courierId || "") === req.courierSession.courierId)
      .map(o => ({ id: o.id, name: o.name, phone: o.phone, address: o.address, locationLat: o.locationLat ?? null, locationLng: o.locationLng ?? null, locationAccuracy: o.locationAccuracy ?? null, items: o.items, total: o.total, delivery: o.delivery, courierEarning: Number(o.courierEarning)||0, courierEarningMode: o.courierEarningMode||"", courierEarningRate: Number(o.courierEarningRate)||0, status: o.status, createdAt: o.createdAt || o.date, comment: o.comment || "", requestMessage:o.requestMessage||"", voiceUrl:o.voiceUrl||"" }));
    res.json({ ok: true, orders });
  } catch (e) { console.error("COURIER_ORDERS_FAILED:", e.message); res.status(500).json({ ok: false, error: "Буюртмаларни олиб бўлмади." }); }
});
app.post("/api/courier/order-status", requireCourier, async (req, res) => {
  const orderId = String(req.body?.orderId || "").trim();
  const status = String(req.body?.status || "");
  const cancelReason = String(req.body?.cancelReason || "").trim().slice(0, 300);
  if (!orderId || !["Курьерда", "Етказилди", "Бекор қилинди"].includes(status) || (status === "Бекор қилинди" && !cancelReason))
    return res.status(400).json({ ok: false, error: "Буюртма ҳолати ёки бекор қилиш сабаби нотўғри." });
  try {
    const updated = await updateOrderById(orderId, order => {
      if (String(order.courierId || "") !== req.courierSession.courierId) return null;
      if (status === "Етказилди" && order.status !== "Курьерда") return null;
      if (status === "Бекор қилинди" && ["Етказилди", "Бекор қилинди"].includes(order.status)) return null;
      let earningFields = {};
       if (status === "Етказилди" && order.status !== "Етказилди") {
         const settingsNow = null; // Rate snapshot is loaded from the current courier account below.
         earningFields = { courierEarningPending: true };
       }
       return { ...order, status, ...earningFields, ...(status === "Бекор қилинди" ? { courierCancelReason: cancelReason, courierCancelledAt: new Date().toISOString() } : {}), courierUpdatedAt: new Date().toISOString() };
    });
    if (!updated) return res.status(404).json({ ok: false, error: "Бу буюртма сизга бириктирилмаган ёки ҳолатни ўзгартириш мумкин эмас." });
     if (status === "Етказилди" && updated.courierEarningPending) {
       const settingsForPay = await readSettings();
       const payCourier = (settingsForPay.couriers || []).find(c => c.id === req.courierSession.courierId);
       const payMode = payCourier?.payMode === "percent" ? "percent" : "fixed";
       const payRate = Math.max(0, Number(payCourier?.payRate) || 0);
       const base = Math.max(0, Number(updated.total) || 0);
       const earning = Math.round((payMode === "percent" ? base * payRate / 100 : payRate) * 100) / 100;
       await updateOrderById(orderId, order => String(order.courierId || "") === req.courierSession.courierId && order.courierEarningPending ? ({ ...order, courierEarning: earning, courierEarningMode: payMode, courierEarningRate: payRate, courierEarningAt: new Date().toISOString(), courierEarningPending: false }) : null);
     }
    // Курьернинг бошқа фаол буюртмаси қолмаган бўлса, уни яна бўш деб белгилаймиз.
    const remaining = (await readOrders()).some(o => String(o.courierId || "") === req.courierSession.courierId && !["Етказилди", "Бекор қилинди"].includes(o.status));
    if (!remaining) {
      const settings = await readSettings();
      const couriers = Array.isArray(settings.couriers) ? settings.couriers : [];
      const courier = couriers.find(c => c.id === req.courierSession.courierId);
      if (courier && courier.active !== false) {
        courier.available = true;
        await writeSettings({ ...settings, couriers });
      }
    }
    res.json({ ok: true, status: updated.status, available: !remaining });
  } catch (e) { console.error("COURIER_STATUS_FAILED:", e.message); res.status(500).json({ ok: false, error: "Ҳолат сақланмади." }); }
});
app.post("/api/admin/assign-courier", requireAdmin, async (req, res) => {
  const orderId = String(req.body?.orderId || "").trim();
  const courierId = String(req.body?.courierId || "").trim();
  if (!orderId || !courierId) return res.status(400).json({ ok: false, error: "Буюртма ва курьерни танланг." });
  try {
    const settings = await readSettings();
    const courier = (settings.couriers || []).find(c => c.id === courierId && c.active !== false && c.available !== false);
    if (!courier) return res.status(409).json({ ok: false, error: "Бу курьер банд ёки фаол эмас. Бўш курьерни танланг." });
    const updated = await updateOrderById(orderId, order => order.requestType === "quick" && order.status !== "Қабул қилинди" && order.status !== "Тайёрланмоқда" ? null : ({ ...order, courierId: courier.id, courierName: courier.name, assignedAt: new Date().toISOString(), status: "Курьерда" }));
    if (!updated) return res.status(404).json({ ok: false, error: "Буюртма топилмади." });
    // Бир курьерга бир вақтда битта фаол буюртма: бириктирилгандан кейин банд қилинади.
    const couriers = Array.isArray(settings.couriers) ? settings.couriers : [];
    const assignedCourier = couriers.find(c => c.id === courier.id);
    if (assignedCourier) {
      assignedCourier.available = false;
      await writeSettings({ ...settings, couriers });
    }
    let push = { sent: 0, configured: false };
    try { push = await sendCourierPush(courier.id, updated); } catch (pushError) { console.error("COURIER_PUSH_FAILED:", pushError.message); }
    res.json({ ok: true, orderId, courier: cleanCourier(assignedCourier || courier), status: updated.status, push });
  } catch (e) { console.error("COURIER_ASSIGN_FAILED:", e.message); res.status(500).json({ ok: false, error: "Курьер бириктирилмади." }); }
});

app.get("/api/orders", requireAdmin, async (_req, res) => {
  try { res.json({ ok: true, orders: await readOrders() }); }
  catch (e) { console.error("ORDERS_READ_FAILED:", e.message); res.status(500).json({ ok: false, error: "Буюртмаларни ўқиб бўлмади." }); }
});
app.post("/api/upload-image", requireAdmin, async (req, res) => {
  try {
    const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(req.body?.dataUrl || "");
    if (!match) return res.status(400).json({ ok: false, error: "Фақат PNG, JPG ёки WEBP расм юкланг." });
    const mime = match[1], ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
    const buffer = Buffer.from(match[2], "base64");
    if (!buffer.length || buffer.length > 5 * 1024 * 1024) return res.status(413).json({ ok: false, error: "Расм ҳажми 5 MB дан ошмаслиги керак." });
    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
    if (supabase) {
      const { error } = await supabase.storage.from(BUCKET).upload(filename, buffer, { contentType: mime, upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
      return res.status(201).json({ ok: true, imageUrl: data.publicUrl });
    }
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
    res.status(201).json({ ok: true, imageUrl: `/uploads/${filename}` });
  } catch (e) { console.error("IMAGE_UPLOAD_FAILED:", e.message); res.status(500).json({ ok: false, error: "Расмни сақлашда хатолик юз берди." }); }
});

// Public tracking reveals status only after matching both order ID and customer phone.
app.get("/api/order-status", async (req, res) => {
  const orderId = String(req.query.orderId || "").trim();
  const phone = String(req.query.phone || "").replace(/\D/g, "");
  if (!orderId || phone.length < 7) return res.status(400).json({ ok: false, error: "Буюртма рақами ва телефонни киритинг." });
  try {
    const all = await readOrders();
    const order = all.find(o => String(o.id || "") === orderId && String(o.phone || "").replace(/\D/g, "") === phone);
    if (!order) return res.status(404).json({ ok: false, error: "Буюртма топилмади. Рақам ва телефонни текширинг." });
    let courier = null;
    if (order.courierId) {
      const settings = await readSettings();
      const found = (settings.couriers || []).find(c => String(c.id) === String(order.courierId));
      if (found && found.active !== false) courier = { name: String(found.name || order.courierName || ""), phone: String(found.phone || "") };
    }
    return res.json({ ok: true, orderId: order.id, status: order.status || "Қабул қилинди", createdAt: order.createdAt || order.date || "", courier, customer:{name:String(order.name||""),phone:String(order.phone||""),address:String(order.address||"")}, items: (order.items||[]).map(x=>({name:String(x.name||""),qty:Number(x.qty)||0,image:String(x.image||"").slice(0,2000)})) });
  } catch (e) { console.error("ORDER_TRACK_FAILED:", e.message); return res.status(500).json({ ok: false, error: "Ҳозир текшириб бўлмади." }); }
});
app.post("/api/order-status", requireAdmin, async (req, res) => {
  const { orderId, status } = req.body || {};
  const allowed = ["Қабул қилинди", "Тайёрланмоқда", "Курьерда", "Етказилди", "Бекор қилинди"];
  if (!orderId || !allowed.includes(status)) return res.status(400).json({ ok: false, error: "Ҳолат нотўғри." });
  try {
    const currentOrders = await readOrders();
    const currentOrder = currentOrders.find(o => String(o.id) === String(orderId));
    if (!currentOrder) return res.status(404).json({ ok: false, error: "Буюртма топилмади." });
    if (status === "Бекор қилинди" && !currentOrder.stockRestored) {
      const allProducts = await readProducts();
      const restore = new Map();
      for (const item of (currentOrder.items || [])) {
        const pid = String(item.productId || "");
        if (pid) restore.set(pid, (restore.get(pid) || 0) + Math.max(0, Math.floor(Number(item.qty) || 0)));
      }
      const restoredProducts = allProducts.map(p => {
        const qty = restore.get(String(p.id)) || 0;
        return qty && Number.isFinite(Number(p.stock)) ? { ...p, stock: Math.min(1000000, Number(p.stock) + qty) } : p;
      });
      if (restore.size) await writeProducts(restoredProducts);
    }
    const updated = await updateOrderById(orderId, order => ({ ...order, status, ...(status === "Бекор қилинди" ? { stockRestored: true } : {}), ...(status === "Етказилди" && !order.loyaltyAwarded ? { loyaltyAwarded: true, loyaltyPoints: Math.floor((Number(order.subtotal || order.total) || 0) * Math.max(0, Math.min(20, Number(order.loyaltyPercentAtOrder ?? 2))) / 100), loyaltyAwardedAt: new Date().toISOString() } : {}) }));
    if (!updated) return res.status(404).json({ ok: false, error: "Буюртма топилмади." });
    return res.json({ ok: true, status, stockRestored: status === "Бекор қилинди" });
  } catch (e) { console.error("ORDER_STATUS_SAVE_FAILED:", e.message); res.status(500).json({ ok: false, error: "Ҳолат сақланмади." }); }
});

app.get("/api/loyalty", async (req, res) => {
  const phone = String(req.query.phone || "").replace(/\D/g, "");
  if (phone.length < 7) return res.status(400).json({ ok:false, error:"Телефон рақамини тўлиқ киритинг." });
  try {
    const all = await readOrders();
    const mine = all.filter(o => String(o.phone || "").replace(/\D/g, "") === phone && o.status === "Етказилди" && o.loyaltyAwarded);
    const earned = mine.reduce((sum,o)=>sum + Math.max(0, Number(o.loyaltyPoints)||0), 0);
    const spent = all.filter(o => String(o.phone || "").replace(/\D/g, "") === phone).reduce((sum,o)=>sum + Math.max(0, Number(o.loyaltySpent)||0), 0);
    const points = Math.max(0, earned - spent);
    res.json({ ok:true, points, earned, spent, orders:mine.length, history:mine.slice(0,20).map(o=>({id:o.id, points:Number(o.loyaltyPoints)||0, date:o.loyaltyAwardedAt||o.createdAt||o.date||""})) });
  } catch(e) { console.error("LOYALTY_READ_FAILED:",e.message); res.status(500).json({ok:false,error:"Бонус маълумотини олиб бўлмади."}); }
});

app.post("/api/quick-request", async (req, res) => {
  const b = req.body || {};
  const name=String(b.name||"").trim(), phone=String(b.phone||"").trim(), address=String(b.address||"").trim(), message=String(b.message||"").trim();
  const voiceDataUrl=String(b.voiceDataUrl||"");
  const voiceMatch=voiceDataUrl.match(/^data:audio\/(webm|ogg|mp4|mpeg|wav);base64,([A-Za-z0-9+/=]+)$/);
  if(!name||!phone||!address||(!message&&!voiceMatch)) return res.status(400).json({ok:false,error:"Исм, телефон, манзил ва матн ёки овозли хабар керак."});
  if(name.length>120||phone.length>40||address.length>500||message.length>1500) return res.status(400).json({ok:false,error:"Маълумот ҳажми меъёрдан ошди."});
  let voiceUrl="";
  if(voiceMatch){
    const buffer=Buffer.from(voiceMatch[2],"base64");
    if(buffer.length>5*1024*1024) return res.status(413).json({ok:false,error:"Овозли хабар 5 MB дан кичик бўлиши керак."});
    const ext=voiceMatch[1]==="mpeg"?"mp3":voiceMatch[1];
    const filename=`voice-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
    try{
      if(supabase){const {error}=await supabase.storage.from(BUCKET).upload(filename,buffer,{contentType:`audio/${voiceMatch[1]}`,upsert:false});if(error)throw error;const {data}=supabase.storage.from(BUCKET).getPublicUrl(filename);voiceUrl=data.publicUrl;}
      else{fs.mkdirSync(UPLOAD_DIR,{recursive:true});fs.writeFileSync(path.join(UPLOAD_DIR,filename),buffer);voiceUrl=`/uploads/${filename}`;}
    }catch(e){console.error("VOICE_UPLOAD_FAILED:",e.message);return res.status(500).json({ok:false,error:"Овозли хабарни сақлаб бўлмади."});}
  }
  const request={id:`EA-Q-${Date.now()}`,requestType:"quick",name,phone,address,requestMessage:message,voiceUrl,voiceMime:voiceMatch?`audio/${voiceMatch[1]}`:"",voiceLanguage:String(b.language||"auto").slice(0,12),items:[],subtotal:0,delivery:0,total:0,status:"Сўров келди",createdAt:new Date().toISOString(),comment:message||"Овозли хабар"};
  try{await saveOrder(request);}catch(e){console.error("QUICK_REQUEST_SAVE_FAILED:",e);return res.status(500).json({ok:false,error:"Сўров сақланмади. Қайта уриниб кўринг."});}
  const text=["🆕 ЭЛ АЗЫК — ЯНГИ ЁРДАМ СЎРОВИ",`🆔 ${request.id}`,`👤 ${name}`,`📞 ${phone}`,`📍 ${address}`,message?`📝 ${message}`:"🎙 Овозли хабар илова қилинди.","","⚠️ Администратор тасдиқлагандан кейингина курьерга беринг."].join("\n");
  let telegramSent=false;
  try{await telegram("sendMessage",{chat_id:ADMIN_CHAT_ID,text});telegramSent=true;
    if(voiceMatch){const form=new FormData();form.append("chat_id",ADMIN_CHAT_ID);form.append("caption",`🎙 ${request.id} · ${name} · ${phone}`);form.append("voice",new Blob([Buffer.from(voiceMatch[2],"base64")],{type:`audio/${voiceMatch[1]}`}),`request.${voiceMatch[1]==="mpeg"?"mp3":voiceMatch[1]}`);const tgMethod=voiceMatch[1]==="webm"?"sendAudio":"sendVoice";const rr=await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${tgMethod}`,{method:"POST",body:form});const jj=await rr.json();if(!rr.ok||!jj.ok)throw new Error(jj.description||"Telegram voice error");}
  }catch(e){console.error("QUICK_REQUEST_TELEGRAM_FAILED:",e.message);}
  res.status(201).json({ok:true,saved:true,telegramSent,requestId:request.id,voiceUrl});
});
app.post("/api/admin/quick-request-confirm", requireAdmin, async (req,res) => {
  const orderId=String(req.body?.orderId||"").trim(), total=Number(req.body?.total);
  if(!orderId || !Number.isFinite(total) || total<0 || total>10000000) return res.status(400).json({ok:false,error:"Тўғри буюртма рақами ва нарх киритинг."});
  try { const updated=await updateOrderById(orderId,o=>o.requestType==="quick"&&o.status==="Сўров келди"?{...o,total,subtotal:total,status:"Қабул қилинди",confirmedAt:new Date().toISOString()}:null); if(!updated)return res.status(409).json({ok:false,error:"Сўров топилмади ёки аввал тасдиқланган."}); res.json({ok:true,order:updated}); }
  catch(e){console.error("QUICK_REQUEST_CONFIRM_FAILED:",e.message);res.status(500).json({ok:false,error:"Тасдиқлаш сақланмади."});}
});

app.post("/api/order", async (req, res) => {
  const b = req.body || {};
  if (!b.name || !b.phone || !b.address || !Array.isArray(b.items) || !b.items.length)
    return res.status(400).json({ ok: false, error: "Исм, телефон, манзил ва товарлар керак." });
  // Онлайн тўлов провайдери ҳали уланмаган: сохта тўлов тасдиғини қабул қилмаймиз.
  if (b.paymentMethod && b.paymentMethod !== "cash")
    return res.status(400).json({ ok: false, error: "Онлайн тўлов ҳали уланмаган. Илтимос, нақд тўловни танланг." });
  b.paymentMethod = "cash";
  const requestedLoyalty = Math.max(0, Math.floor(Number(b.loyaltyUse) || 0));
  if (String(b.name).length > 120 || String(b.phone).length > 40 || String(b.address).length > 500 || String(b.comment || "").length > 1000 || b.items.length > 100)
    return res.status(400).json({ ok: false, error: "Буюртма маълумотлари меъёрдан ошди." });
  // Омбор қолдиғини серверда текшириш ва буюртма қабул қилинганда камайтириш.
  let productsBefore = null;
  let productsAfter = null;
  try {
    productsBefore = await readProducts();
    const requested = new Map();
    for (const item of b.items) {
      const pid = String(item.productId || "");
      if (pid) requested.set(pid, (requested.get(pid) || 0) + Math.max(0, Math.floor(Number(item.qty) || 0)));
    }
    for (const [pid, qty] of requested) {
      const product = productsBefore.find(p => String(p.id) === pid);
      if (!product) return res.status(409).json({ ok: false, error: "Буюртмадаги товар топилмади. Саҳифани янгилаб қайта урининг." });
      if (Number.isFinite(Number(product.stock)) && Number(product.stock) < qty)
        return res.status(409).json({ ok: false, error: `${product.name?.uz || product.name?.ky || product.name || "Товар"}: омборда етарли қолдиқ йўқ. Қолдиқ: ${product.stock} дона.` });
    }
    productsAfter = productsBefore.map(p => {
      const qty = requested.get(String(p.id)) || 0;
      return qty && Number.isFinite(Number(p.stock)) ? { ...p, stock: Math.max(0, Number(p.stock) - qty) } : p;
    });
    if (requested.size) await writeProducts(productsAfter);
  } catch (e) {
    console.error("STOCK_CHECK_FAILED:", e.message);
    return res.status(500).json({ ok: false, error: "Омбор қолдиғини текшириб бўлмади. Кейинроқ қайта урининг." });
  }
  let loyaltyBalance = 0;
  try {
    if (requestedLoyalty > 0) {
      const phone = String(b.phone).replace(/\D/g, "");
      if (phone.length < 7) throw new Error("Бонус учун телефон рақами нотўғри.");
      const allOrders = await readOrders();
      const earned = allOrders.filter(o => String(o.phone || "").replace(/\D/g, "") === phone && o.status === "Етказилди" && o.loyaltyAwarded).reduce((sum,o)=>sum+Math.max(0,Number(o.loyaltyPoints)||0),0);
      const spent = allOrders.filter(o => String(o.phone || "").replace(/\D/g, "") === phone).reduce((sum,o)=>sum+Math.max(0,Number(o.loyaltySpent)||0),0);
      loyaltyBalance = Math.max(0, earned-spent);
      if (requestedLoyalty > loyaltyBalance) throw new Error(`Бонус етарли эмас. Мавжуд баланс: ${loyaltyBalance} сом.`);
      const payable = Math.max(0, Number(b.subtotal)||0) + Math.max(0,Number(b.delivery)||0);
      if (requestedLoyalty > payable) throw new Error("Бонус буюртма суммасидан кўп бўлиши мумкин эмас.");
    }
  } catch(e) {
    if (productsBefore && productsAfter) { try { await writeProducts(productsBefore); } catch(restoreError) { console.error("STOCK_ROLLBACK_FAILED:",restoreError.message); } }
    return res.status(400).json({ok:false,error:e.message||"Бонус балансини текшириб бўлмади."});
  }
  b.loyaltySpent = requestedLoyalty;
  b.total = Math.max(0, Number(b.subtotal)||0) + Math.max(0, Number(b.delivery)||0) - requestedLoyalty;
  let autoCourier = null;
  try {
    const settings = await readSettings();
    // Бириктирилган курьер банд бўлса ҳам янги буюртмалар навбатга тушиб,
    // ўша курьернинг рўйхатида тўпланиши керак. Аввал бўш курьерни танлаймиз;
    // бўш курьер бўлмаса, фаол асосий курьерга бириктирамиз.
    const enabledCouriers = Array.isArray(settings.couriers)
      ? settings.couriers.filter(c => c.active !== false)
      : [];
    const availableCouriers = enabledCouriers.filter(c => c.available !== false);
    autoCourier = availableCouriers.find(c => String(c.id) === String(settings.primaryCourierId))
      || availableCouriers[0]
      || enabledCouriers.find(c => String(c.id) === String(settings.primaryCourierId))
      || enabledCouriers[0]
      || null;
  } catch (e) { console.error("AUTO_COURIER_LOOKUP_FAILED:", e.message); }
  const order = { ...b, loyaltyPercentAtOrder: Math.max(0, Math.min(20, Number((await readSettings()).loyaltyPercent ?? 2))), id: `EA-${Date.now()}`, status: "Қабул қилинди", ...(autoCourier ? { courierId: autoCourier.id, courierName: autoCourier.name, assignedAt: new Date().toISOString() } : {}), createdAt: new Date().toISOString() };
  try { await saveOrder(order); if (autoCourier) { try { const settings = await readSettings(); const couriers = Array.isArray(settings.couriers) ? settings.couriers : []; const assigned = couriers.find(c => c.id === autoCourier.id); if (assigned) { assigned.available = false; await writeSettings({ ...settings, couriers }); } } catch (availabilityError) { console.error("AUTO_COURIER_AVAILABILITY_FAILED:", availabilityError.message); } try { await sendCourierPush(autoCourier.id, order); } catch (pushError) { console.error("AUTO_COURIER_PUSH_FAILED:", pushError.message); } } }
  catch (e) {
    console.error("ORDER_SAVE_FAILED:", e);
    if (productsBefore && productsAfter) { try { await writeProducts(productsBefore); } catch (restoreError) { console.error("STOCK_ROLLBACK_FAILED:", restoreError.message); } }
    return res.status(500).json({ ok: false, error: "Буюртма сақланмади." });
  }
  try {
    await telegram("sendMessage", { chat_id: ADMIN_CHAT_ID, text: formatOrder(order) });
    res.status(201).json({ ok: true, saved: true, telegramSent: true, orderId: order.id, total: order.total, loyaltySpent: order.loyaltySpent });
  } catch (e) {
    console.error("TELEGRAM_SEND_FAILED:", e.message);
    res.status(202).json({ ok: true, saved: true, telegramSent: false, orderId: order.id, total: order.total, loyaltySpent: order.loyaltySpent, warning: e.message });
  }
});

app.listen(PORT, async () => {
  console.log(`EL AZYK server listening on port ${PORT}`);
  if (!ADMIN_PASSWORD || !SESSION_SECRET) console.error("ADMIN_PASSWORD ёки SESSION_SECRET созланмаган.");
  if (BOT_TOKEN) {
    try { const me = await telegram("getMe"); console.log(`TELEGRAM OK: @${me.username}`); }
    catch (e) { console.error("TELEGRAM TOKEN CHECK FAILED:", e.message); }
  } else console.error("BOT_TOKEN созланмаган.");
  if (supabase) {
    try { await migrateLocalData(); console.log("SUPABASE CONNECTED: database and storage"); }
    catch (e) { console.error("SUPABASE_STARTUP_ERROR:", e.message); }
  } else console.log("SUPABASE NOT CONFIGURED: using local-file storage");
});
