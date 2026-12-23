'use strict';
// Formspree의 공개 폼 URL만 입력합니다. 비밀 키는 사용하지 않습니다.
const FORM_URL = 'https://formspree.io/f/maejlbgk';
const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const themeButton = $('#theme');
let theme;
try { theme = localStorage.getItem('counsel-theme'); } catch {}
const renderTheme = () => {
  const dark = theme ? theme === 'dark' : systemDark.matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', dark ? '라이트 모드로 변경' : '다크 모드로 변경');
};
renderTheme();
systemDark.addEventListener('change', renderTheme);
themeButton.addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('counsel-theme', theme); } catch {}
  renderTheme();
});

const hamburger = $('#hamburger');
const menu = $('#menu');
const openMenu = open => {
  menu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};
hamburger.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target)) openMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    openMenu(false);
    hamburger.focus();
  }
});
matchMedia('(min-width:768px)').addEventListener('change', () => openMenu(false));
// 앵커 이동은 CSS scroll-behavior를 이용하여 주소와 뒤로 가기를 유지합니다.
const scrollState = () => {
  $('header').classList.toggle('scrolled', scrollY > 60);
  $('#top').hidden = scrollY <= 300;
};
window.addEventListener('scroll', scrollState, { passive:true });
scrollState();
$('#top').addEventListener('click', () => {
  window.scrollTo({ top:0, behavior:reduced.matches ? 'instant' : 'smooth' });
  $('.logo').focus({preventScroll:true});
});
if (!reduced.matches) {
  const line = $('.typing');
  const phrase = line.textContent;
  line.setAttribute('aria-label', phrase);
  let count = 0;
  const type = () => {
    line.textContent = phrase.slice(0, ++count);
    if (count < phrase.length) setTimeout(type, 38);
  };
  type();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target,intersectionRatio}) => {
      if (intersectionRatio < .2) return;
      target.classList.remove('pending');
      target.classList.add('revealed');
      observer.unobserve(target);
    });
  }, {threshold:0.2});
  document.querySelectorAll('.model,.methods article,.cards article,.base').forEach(el => {
    if (el.offsetHeight > innerHeight * 4) return;
    el.classList.add('pending');
    observer.observe(el);
    el.addEventListener('focusin', () => el.classList.remove('pending'));
  });
}

// 공개 저장소 중 명시적으로 선정한 두 개만 표시합니다.
const allowed = ['Rorschach95','PBT_Curve_Map'];
const list = $('#repos');
const filters = $('#filters');
const state = {status:'loading', repos:[], filter:'전체'};
const makeButton = (text, action) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', action);
  return button;
};
const createCard = ({name,language}) => {
  const card = document.createElement('article');
  const link = document.createElement('a');
  link.href = 'https://github.com/PassionWoo/' + name;
  link.textContent = name + ' ↗';
  const tag = document.createElement('small');
  tag.textContent = language;
  card.append(link,tag);
  return card;
};
const renderProjects = () => {
  const {status,repos,filter} = state;
  filters.textContent = '';
  if (status !== 'success') {
    list.textContent = {
      loading:'저장소를 불러오는 중입니다.',
      empty:'표시할 상담학 저장소가 없습니다.',
      error:'GitHub에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.'
    }[status];
    if (status === 'error') {
      const retry = makeButton('다시 시도', fetchProjects);
      retry.className = 'btn';
      list.append(retry);
    }
    return;
  }
  const languages = ['전체', ...new Set(repos.map(repo => repo.language))];
  languages.forEach((lang,i) => {
    const button = makeButton(lang, () => {
      state.filter = lang;
      renderProjects();
      filters.children[i].focus({preventScroll:true});
    });
    button.setAttribute('aria-pressed', String(lang === filter));
    filters.append(button);
  });
  const shown = repos.filter(repo => filter === '전체' || repo.language === filter);
  list.textContent = '';
  list.append(...shown.map(createCard));
};
const request = async (url,options = {}) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(),15000);
  try {
    const response = await fetch(url,{...options,signal:controller.signal});
    if (!response.ok) throw new Error(String(response.status));
    return await response.json();
  } finally { clearTimeout(timer); }
};
const fetchProjects = async () => {
  state.status = 'loading';
  renderProjects();
  try {
    const data = await request('https://api.github.com/users/PassionWoo/repos?per_page=100&sort=updated');
    state.repos = data.filter(repo => !repo.fork && allowed.includes(repo.name))
      .map(({name,language}) => ({name,language:language || '기타'}));
    state.status = state.repos.length ? 'success' : 'empty';
  } catch { state.status = 'error'; }
  renderProjects();
};
fetchProjects();

const form = $('form');
const result = $('#result');
const fields = [...form.querySelectorAll('input, textarea')];
const checkField = field => {
  const value = field.value.trim();
  let error = '';
  if (!value) error = {name:'이름을 입력해 주세요.',email:'이메일을 입력해 주세요.',message:'메시지를 입력해 주세요.'}[field.name];
  else if (field.type === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    error = '이메일 형식을 확인해 주세요.';
  }
  field.setAttribute('aria-invalid',String(Boolean(error)));
  $('#' + field.id + '-msg').textContent = error;
  return !error;
};
const notice = FORM_URL ? '' : '현재 이메일 접수 준비 중입니다. 문의 내용을 복사해 카페에서 전달할 수 있습니다.';
result.textContent = notice;
fields.forEach(field => field.addEventListener('input', () => {
  checkField(field);
  result.textContent = notice;
}));
const send = $('form button');
if (!FORM_URL) send.textContent = '문의 내용 복사하기';
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.disabled) return;
  if (!fields.map(checkField).every(Boolean)) {
    $('form [aria-invalid=true]').focus();
    return;
  }
  if (!FORM_URL) {
    const text = fields.map(field => field.labels[0].textContent + ' · ' + field.value.trim()).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      result.textContent = '복사했습니다. 카페에서 직접 전달해 주세요. 아직 전송되지 않았습니다.';
    } catch {
      const copy = document.createElement('textarea');
      copy.value = text;
      copy.readOnly = true;
      copy.setAttribute('aria-label','복사할 문의 내용');
      result.textContent = '선택된 문구를 복사해 주세요. 아직 전송되지 않았습니다.';
      result.append(copy);
      copy.select();
    }
    return;
  }
  send.disabled = true;
  fields.forEach(field => field.readOnly = true);
  result.textContent = '전송 중입니다…';
  try {
    const data = await request(FORM_URL, {
      method:'POST',headers:{Accept:'application/json'},body:new FormData(form)
    });
    if (data.errors || data.ok === false || String(data.success) === 'false') throw new Error();
    form.reset();
    result.textContent = '메시지가 접수되었습니다. 감사합니다.';
  } catch {
    result.textContent = '전송을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.';
  } finally {
    send.disabled = false;
    fields.forEach(field => field.readOnly = false);
  }
});
