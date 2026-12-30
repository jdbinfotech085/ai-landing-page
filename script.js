
    // Enquiry links scroll directly to the form in the hero banner.
    document.querySelectorAll('.open-enquiry').forEach(link => {
      link.setAttribute('href', '#demo-enquiry');
    });

        const courseSelect = document.getElementById('lead-course');

    // Prepare the same enquiry for the institute email and WhatsApp.
    document.getElementById('demo-enquiry-form').addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;

      const lead = {
        name: document.getElementById('lead-name').value.trim(),
        phone: document.getElementById('lead-phone').value.trim(),
        email: document.getElementById('lead-email').value.trim(),
        course: courseSelect.value
      };
      const message = [
        'New Free Demo Enquiry - JDB Infotech',
        'Name: ' + lead.name,
        'Mobile: +91 ' + lead.phone,
        'Email: ' + lead.email,
        'Course: ' + lead.course
      ].join('\n');

      const whatsappUrl = 'https://wa.me/917073734854?text=' + encodeURIComponent(message);
      const emailUrl = 'mailto:hr@jdbinfotech.co.in?subject=' +
        encodeURIComponent('New Free Demo Enquiry - ' + lead.name) +
        '&body=' + encodeURIComponent(message);

      window.open(whatsappUrl, '_blank', 'noopener');
      window.location.href = emailUrl;
      document.getElementById('form-status').classList.add('show');
    });
    // ===== Animations & interactivity =====
    (function () {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Scroll reveal with stagger
      const groups = ['.section-head', '.grid-3', '.grid-4', '.curriculum', '.steps', '.why-list', '.stats-grid', '.highlight-grid', '.faq-list', '.contact-grid'];
      const targets = [];
      groups.forEach(sel => document.querySelectorAll(sel).forEach(group => {
        if (sel === '.section-head') { targets.push([group, 0]); return; }
        Array.from(group.children).forEach((child, i) => targets.push([child, Math.min(i, 6) * 0.08]));
      }));
      document.querySelectorAll('.why-panel').forEach(el => { el.classList.add('reveal-left'); targets.push([el, 0]); });
      const cta = document.querySelector('.cta-inner'); if (cta) targets.push([cta, 0]);
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      targets.forEach(([el, d]) => { el.classList.add('reveal'); el.style.setProperty('--d', d + 's'); io.observe(el); });

      // Count-up numbers
      const counters = document.querySelectorAll('.count');
      const cio = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          const el = e.target, end = +el.dataset.count, dur = 1600, t0 = performance.now();
          const tick = now => {
            const p = Math.min((now - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(end * ease);
            if (p < 1) requestAnimationFrame(tick);
          };
          if (reduce) el.textContent = end; else requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      }, { threshold: 0.5 });
      counters.forEach(c => cio.observe(c));

      // Header shadow, progress bar, back-to-top
      const header = document.querySelector('header'), bar = document.getElementById('progress-bar'), topBtn = document.getElementById('to-top');
      const onScroll = () => {
        const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
        header.classList.toggle('scrolled', y > 10);
        bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
        topBtn.classList.toggle('show', y > 600);
      };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      // Active nav link on scroll
      const navLinks = Array.from(document.querySelectorAll('nav a'));
      const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
      const sio = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(sec => sio.observe(sec));

      // 3D tilt on hover for cards (desktop only)
      if (!reduce && window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.career-grid .card, .stat, .highlight, .module').forEach(card => {
          card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
            card.style.transform = 'perspective(700px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 7) + 'deg) translateY(-6px)';
          });
          card.addEventListener('mouseleave', () => { card.style.transform = ''; });
        });
      }

      // Close other FAQ items when one opens
      const faqs = document.querySelectorAll('.faq-list details');
      faqs.forEach(d => d.addEventListener('toggle', () => { if (d.open) faqs.forEach(o => { if (o !== d) o.open = false; }); }));
    })();
    // ===== Course tabs =====
    document.querySelectorAll('[data-tab]').forEach(t => t.addEventListener('click', () => {
      const id = t.dataset.tab;
      document.querySelectorAll('#curriculum .curriculum').forEach(p => p.hidden = p.id !== 'p-' + id);
      document.querySelectorAll('.course-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === id));
    }));
    // ===== Hero: rotating 3D neural network =====
    (function () {
      const hero = document.getElementById('home'), cv = document.getElementById('hero-net'), ctx = cv.getContext('2d');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const N = 130, pts = Array.from({ length: N }, (_, i) => { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [r * Math.cos(a), y, r * Math.sin(a)]; });
      const links = [];
      pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && Math.hypot(a[0]-b[0], a[1]-b[1], a[2]-b[2]) < .46) links.push([i, j]); }));
      let w, h, t = 0, mx = 0, my = 0, visible = true;
      function size() { const d = Math.min(devicePixelRatio || 1, 2); w = hero.clientWidth; h = hero.clientHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); }
      function draw() {
        ctx.clearRect(0, 0, w, h);
        const wide = w > 900, R = Math.min(w * .42, h * .44), cx = w * (wide ? .46 : .5), cy = h * (wide ? .48 : .25);
        const ry = t * .004 + mx, rx = -.25 + my;
        const q = pts.map(([x, y, z]) => {
          const X = x * Math.cos(ry) - z * Math.sin(ry), Z = x * Math.sin(ry) + z * Math.cos(ry);
          const Y = y * Math.cos(rx) - Z * Math.sin(rx), D = y * Math.sin(rx) + Z * Math.cos(rx), s = 3 / (3 - D);
          return [cx + X * R * s, cy + Y * R * s, (D + 1) / 2, s];
        });
        links.forEach(([i, j], k) => {
          const a = q[i], b = q[j], depth = (a[2] + b[2]) / 2;
          ctx.strokeStyle = 'rgba(110,160,255,' + (.06 + .38 * depth) + ')';
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          if (k % 9 === 0) { const p = (t * .012 + k * .137) % 1; ctx.fillStyle = 'rgba(127,240,255,' + depth + ')'; ctx.fillRect(a[0] + (b[0]-a[0]) * p - 1.5, a[1] + (b[1]-a[1]) * p - 1.5, 3, 3); }
        });
        q.forEach(([x, y, d, s], i) => { ctx.fillStyle = (i % 3 ? 'rgba(87,217,255,' : 'rgba(181,140,255,') + (.2 + .8 * d) + ')'; ctx.shadowColor = '#7fe0ff'; ctx.shadowBlur = 9 * d; ctx.beginPath(); ctx.arc(x, y, (1.2 + 2.6 * d) * s * .8, 0, 6.283); ctx.fill(); });
        ctx.shadowBlur = 0;
      }
      size(); addEventListener('resize', size);
      new IntersectionObserver(e => visible = e[0].isIntersecting).observe(hero);
      hero.addEventListener('mousemove', e => { if (!reduce) { mx = (e.clientX / innerWidth - .5) * .8; my = (e.clientY / innerHeight - .5) * .4; } });
      if (!reduce) (function loop() { if (visible) { t++; draw(); } requestAnimationFrame(loop); })();
    })();
  