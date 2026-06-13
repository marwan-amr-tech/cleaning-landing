       // Counter animation
        function animateCounter(id, target, suffix) {
            const el = document.getElementById(id);
            if (!el) return;
            let current = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
                current = Math.min(current + step, target);
                el.textContent = current.toLocaleString('ar-SA') + suffix;
                if (current >= target) clearInterval(timer);
            }, 30);
        }
        // Trigger counters when hero visible
        const heroObs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                animateCounter('c1', 2500, '');
                animateCounter('c2', 98, '');
                animateCounter('c3', 5000, '');
                heroObs.disconnect();
            }
        }, { threshold: .3 });
        heroObs.observe(document.querySelector('.hero-stats'));

        // Scroll reveal
        const revObs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible') } });
        }, { threshold: .1 });
        document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

        // Form submit
        function submitForm() {
            const btn = document.querySelector('.form-submit');
            btn.textContent = '✅ تم إرسال طلبك بنجاح!';
            btn.style.background = '#16a34a';
            setTimeout(() => { btn.textContent = 'إرسال الطلب — احصل على خصم ١٥٪ 🎁'; btn.style.background = ''; }, 3500);
        }