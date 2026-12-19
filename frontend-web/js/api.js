/* ============ API 请求封装 + 登录态管理 ============ */
const BASE = 'http://localhost:8081';

/** 获取登录信息 {token, id, username, nickname, role, avatar, phone, email} */
function getLogin() {
  try { return JSON.parse(localStorage.getItem('sp_login') || 'null'); } catch (e) { return null; }
}
function setLogin(data) { localStorage.setItem('sp_login', JSON.stringify(data)); }
function logout() {
  localStorage.removeItem('sp_login');
  // 兼容 iframe 内外两种环境
  if (window.top !== window.self) { window.top.location.href = 'index.html'; }
  else { location.href = 'index.html'; }
}

/** 相对图片路径转绝对地址 */
function imgUrl(p) { return p ? (p.startsWith('http') ? p : BASE + p) : ''; }

/** 统一请求：自动携带 JWT；401 自动踢回登录页；非 200 code 抛异常 */
async function api(method, path, body, isForm) {
  const login = getLogin();
  const headers = {};
  if (login && login.token) headers['Authorization'] = 'Bearer ' + login.token;
  if (!isForm) headers['Content-Type'] = 'application/json';
  const resp = await fetch(BASE + path, {
    method, headers,
    body: isForm ? body : (body === undefined ? null : JSON.stringify(body))
  });
  const data = await resp.json();
  if (data.code === 401) { logout(); throw new Error(data.msg || '未登录'); }
  if (data.code !== 200) throw new Error(data.msg || '请求失败');
  return data.data;
}
const GET = (p) => api('GET', p);
const POST = (p, b) => api('POST', p, b);
const PUT = (p, b) => api('PUT', p, b);
const DEL = (p) => api('DELETE', p);

/** 上传图片，返回 /api/files/** 路径 */
async function uploadImage(file) {
  const fd = new FormData();
  fd.append('file', file);
  const r = await api('POST', '/api/file/upload', fd, true);
  return r.url;
}

/** 轻提示 */
function toast(msg, ok = true) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.style.background = ok ? 'var(--text)' : 'var(--danger)';
  t.style.display = 'block';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.style.display = 'none', 2200);
}

/** 页面守卫：未登录跳转 */
function requireLogin() {
  if (!getLogin()) {
    if (window.top !== window.self) window.top.location.href = 'index.html';
    else location.href = 'index.html';
    throw new Error('未登录');
  }
}

const ROLE_NAME = ['学生', '志愿者', '管理员'];
function roleName(r) { return ROLE_NAME[r] || '未知'; }

/** 逗号分隔照片串转数组 */
function photosOf(a) { return (a && a.photos ? a.photos.split(',').filter(x => x.trim()) : []); }

/** 状态中文 -> 标签样式 */
function stClass(s) {
  if (s === '待审核' || s === '待处理' || s === '待领养' || s === '救助中' || s === '已接单') return 'st st-warn';
  if (s === '通过' || s === '已完成' || s === '已领养') return 'st st-ok';
  if (s === '驳回' || s === '已下架') return 'st st-bad';
  return 'st st-gray';
}

/** 审核状态 */
function auditText(n) { return n === 1 ? '已通过' : (n === 2 ? '已下架' : '待审核'); }
function auditClass(n) { return n === 1 ? 'st st-ok' : (n === 2 ? 'st st-bad' : 'st st-warn'); }

/** 动物照片第一张 */
function coverOf(a) { const p = photosOf(a); return p.length ? p[0] : ''; }
