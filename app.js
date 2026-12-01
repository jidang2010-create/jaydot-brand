(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  var form = document.getElementById('lead-form');
  var typeSel = document.getElementById('type');
  var msg = document.getElementById('form-msg');
  var btn = document.getElementById('submit-btn');

  // CTA buttons preselect the form type
  document.querySelectorAll('[data-type]').forEach(function (el) {
    el.addEventListener('click', function () {
      var t = el.getAttribute('data-type');
      if (typeSel && t) typeSel.value = t;
    });
  });

  // Preselect from URL (?type=inquiry) and capture traffic source (?src=threads)
  var params = new URLSearchParams(location.search);
  if (params.get('type')) typeSel.value = params.get('type');
  var source = params.get('src') || params.get('utm_source') || (document.referrer ? new URL(document.referrer).hostname : 'direct');

  function setMsg(text, kind) {
    msg.textContent = text;
    msg.className = 'form-msg ' + (kind || '');
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var fd = new FormData(form);
    if (fd.get('website')) return; // honeypot

    var name = (fd.get('name') || '').toString().trim();
    var email = (fd.get('email') || '').toString().trim();
    if (!name) return setMsg('이름을 입력해주세요.', 'err');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg('이메일 주소를 확인해주세요.', 'err');
    if (!fd.get('consent')) return setMsg('연락처 수집에 동의해주세요.', 'err');

    var payload = {
      type: fd.get('type'),
      name: name,
      email: email,
      sns: (fd.get('sns') || '').toString().trim() || null,
      interests: fd.getAll('interest'),
      level: fd.get('level'),
      message: (fd.get('message') || '').toString().trim() || null,
      source: source.slice(0, 100)
    };

    btn.disabled = true;
    setMsg('보내는 중...', '');
    try {
      var cfg = window.JAYDOT_CONFIG || {};
      var res = await fetch(cfg.SUPABASE_URL + '/rest/v1/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': cfg.SUPABASE_KEY,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      setMsg('접수됐어요! 남겨주신 이메일로 곧 연락드릴게요. 🙌', 'ok');
    } catch (err) {
      console.error(err);
      setMsg('전송에 실패했어요. 잠시 후 다시 시도하거나 Threads DM으로 연락주세요.', 'err');
    } finally {
      btn.disabled = false;
    }
  });
})();
