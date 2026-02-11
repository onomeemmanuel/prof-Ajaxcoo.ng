document.addEventListener('DOMContentLoaded', () => {
	const projects = [
		{ title: 'Educational Content Platform', desc: 'A web platform for sharing educational resources and tutorials on business, entrepreneurship, and technology. Designed to help students learn and grow professionally.', meta: '2024 · Web Development', link: '#', img: 'https://www.bing.com/ck/a?!&&p=65015201e9a52ade697284e80aa4cb505582101eae6182dc0019875585c0f4a7JmltdHM9MTc3MDY4MTYwMA&ptn=3&ver=2&hsh=4&fclid=319a17f2-f43b-61c7-2e49-01f8f5336080&psq=gateway+polytechnic+saapade&u=a1aHR0cHM6Ly9uZXcuZ2Fwb3NhLmVkdS5uZy8' },
		{ title: 'Business & Entrepreneurship Mentoring', desc: 'Created mentoring content and guidance for aspiring entrepreneurs and business enthusiasts. Focused on practical skills and personal development through social media channels.', meta: '2024 · Mentoring Initiative', link: '#', img: 'https://www.bing.com/ck/a?!&&p=9debe6343f48df1b1cbd0b017426d40225e1c38269e62ab1a2a93223c43ebdbcJmltdHM9MTc3MDY4MTYwMA&ptn=3&ver=2&hsh=4&fclid=319a17f2-f43b-61c7-2e49-01f8f5336080&psq=business+site&u=a1aHR0cHM6Ly93d3cuYnVzaW5lc3NsaXN0LmNvbS5uZy8' },


		{ title: 'Digital Presence & Brand Building', desc: 'Built and managed professional presence across multiple digital platforms including YouTube, Instagram, TikTok, and LinkedIn. Creating valuable content on education and business growth.', meta: '2024 · Digital Marketing', link: '#', img: 'https://youtube.com/@profajaxcoo?si=G67rpPDYnd5ur4E7https://youtube.com/@profajaxcoo?si=G67rpPDYnd5ur4E7' }
	];

	const images = [
		{src:'image/profile/prof i3.jpeg', caption:'Keynote presentation on web education'},
		{src:'image/profile/prof iamges.jpeg', caption:'Collaborative research workshop'},
		{src:'image/profile/prof14.jpeg', caption:'Professional headshot'},
		{src:'image/profile/profi5.jpeg', caption:'Classroom instruction and mentoring'},
		{src:'image/profile/profi6.jpeg', caption:'Community engagement and fieldwork'}
	];

	const cardsEl = document.getElementById('cards');
	projects.forEach(p => {
		const card = document.createElement('article');
		card.className = 'card';
		card.innerHTML = `
			<img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200'><rect width='100%' height='100%' fill='%23f3f6ff'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%23666'>Loading</text></svg>" data-src="${p.img}" alt="${p.title}" class="card-img lazy" style="width:100%;height:120px;object-fit:cover;border-radius:8px;margin-bottom:10px" loading="lazy">
			<h4>${p.title}</h4>
			<p>${p.desc}</p>
			<div class="meta">${p.meta} • <a href="${p.link}">Details</a></div>
		`;
		cardsEl.appendChild(card);
	});

	const gallery = document.getElementById('galleryGrid');
	images.forEach((im, i) => {
		const img = document.createElement('img');
		img.dataset.src = im.src;
		img.alt = im.caption || `Image ${i+1}`;
		img.tabIndex = 0;
		img.className = 'lazy';
		img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"></svg>';
		img.addEventListener('click', () => openModal(im));
		img.addEventListener('keydown', (e) => { if (e.key === 'Enter') openModal(im); });
		gallery.appendChild(img);
	});

	// Lazy-load images using IntersectionObserver
	const lazyImages = document.querySelectorAll('img.lazy');
	if ('IntersectionObserver' in window) {
		const imgObserver = new IntersectionObserver((entries, observer) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					const el = entry.target;
					const src = el.dataset.src || el.getAttribute('data-src');
					if (src) {
						el.src = src;
						el.classList.remove('lazy');
					}
					observer.unobserve(el);
				}
			});
		}, {rootMargin: '50px 0px', threshold: 0.01});
		lazyImages.forEach(img => imgObserver.observe(img));
	} else {
		// Fallback: load all
		lazyImages.forEach(img => { const s = img.dataset.src || img.getAttribute('data-src'); if (s) img.src = s; });
	}

	// Modal behavior
	const modal = document.getElementById('modal');
	const modalImg = document.getElementById('modalImg');
	const modalCaption = document.getElementById('modalCaption');
	const modalClose = document.getElementById('modalClose');

	function openModal(item){
		modalImg.src = item.src;
		modalCaption.textContent = item.caption || '';
		modal.classList.remove('hidden');
		modal.setAttribute('aria-hidden','false');
	}
	function closeModal(){
		modal.classList.add('hidden');
		modal.setAttribute('aria-hidden','true');
		modalImg.src = '';
		modalCaption.textContent = '';
	}
	modalClose.addEventListener('click', closeModal);
	modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
	document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });

	// set year
	const year = new Date().getFullYear();
	const yearEl = document.getElementById('year');
	if(yearEl) yearEl.textContent = year;

	// Smooth scroll & active nav highlighting
	const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
	navLinks.forEach(a => {
		a.addEventListener('click', (e) => {
			const href = a.getAttribute('href');
			if (href && href.startsWith('#')) {
				e.preventDefault();
				const target = document.querySelector(href);
				if (target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
				// update active state
				navLinks.forEach(n => n.classList.remove('active'));
				a.classList.add('active');
			}
		});
	});

	// Observe sections to toggle active nav link
	const sections = document.querySelectorAll('main > section[id]');
	if ('IntersectionObserver' in window) {
		const secObserver = new IntersectionObserver((entries) => {
			entries.forEach(en => {
				const id = en.target.id;
				const link = document.querySelector(`.main-nav a[href="#${id}"]`);
				if (link) link.classList.toggle('active', en.isIntersecting && en.intersectionRatio > 0.4);
			});
		}, {threshold: [0.4]});
		sections.forEach(s => secObserver.observe(s));
	}
});
