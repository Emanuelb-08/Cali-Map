document.addEventListener('DOMContentLoaded', () => {
    const captions = [
        'Cali tower – Torre de Cali',
        'Tejada Cat, Cat park – Gato de Tejada, Parque del Gato',
        'Cali Zoo – Zoológico de Cali',
        'Christ the King Monument – Monumento a Cristo Rey',
        'Cali Fair (2025) – Feria de Cali (2025)',
        'World Salsa Festival (2025) – Festival Mundial de la Salsa (2025)',
        'Empanadas, typical Cali food – Empanadas, comida típica de Cali',
        'Cocada, typical Cali sweet – Cocada, dulce típico de Cali'
    ];

    document.querySelectorAll('.subsection-image').forEach((image, index) => {
        if (!captions[index]) return;
        const caption = document.createElement('p');
        caption.className = 'subsection-image-caption';
        caption.textContent = captions[index];
        image.insertAdjacentElement('afterend', caption);
    });

    const captionStyle = document.createElement('style');
    captionStyle.textContent = '.subsection-image-caption{margin:-8px 20px 16px;color:#b0b0b0;font-size:.875rem;line-height:1.4;text-align:center}';
    document.head.appendChild(captionStyle);

    document.querySelectorAll('.main-section').forEach((section) => {
        const subsections = Array.from(section.children).filter((child) => child.classList.contains('subsection'));
        if (!subsections.length || section.querySelector('.subsections-grid')) return;
        const grid = document.createElement('div');
        grid.className = 'subsections-grid';
        subsections.forEach((subsection) => grid.appendChild(subsection));
        section.appendChild(grid);
    });

    document.querySelectorAll('.subsection').forEach((subsection, index) => {
        const title = subsection.querySelector('.subsection-title');
        if (!title) return;
        if (index === 0) subsection.classList.add('is-open');
        title.setAttribute('aria-expanded', String(subsection.classList.contains('is-open')));
        title.addEventListener('click', () => {
            const section = subsection.closest('.main-section');
            if (!section) return;
            const shouldOpen = !subsection.classList.contains('is-open');
            section.querySelectorAll('.subsection').forEach((card) => {
                card.classList.toggle('is-open', shouldOpen && card === subsection);
                card.querySelector('.subsection-title')?.setAttribute('aria-expanded', String(shouldOpen && card === subsection));
            });
        });
    });

    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const openImage = (image) => {
        if (!modal || !modalImage || !modalTitle || !image) return;
        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modalTitle.textContent = image.closest('.slide')?.querySelector('h4')?.textContent || image.alt || 'Experience image';
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    };
    const closeImage = () => {
        if (!modal || !modalImage) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        modalImage.src = '';
        modalImage.alt = '';
        if (modalTitle) modalTitle.textContent = '';
    };

    document.querySelectorAll('.slide').forEach((slide) => {
        if (!slide.querySelector('.slide-content')) return;
        slide.setAttribute('tabindex', '0');
        slide.setAttribute('role', 'button');
        slide.addEventListener('click', (event) => {
            if (event.target.closest('.slide-btn')) return;
            const image = event.target.closest('img');
            if (image) openImage(image);
        });
        slide.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openImage(slide.querySelector('img'));
        });
    });
    modal?.addEventListener('click', (event) => {
        if (event.target === modal || event.target.closest('.image-modal-close')) closeImage();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeImage();
    });

    document.querySelectorAll('.lang-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const lang = button.dataset.lang;
            document.querySelectorAll('[data-en][data-es]').forEach((element) => {
                const text = element.dataset[lang];
                if (text) element.textContent = text;
            });
            document.querySelectorAll('.lang-btn').forEach((item) => {
                const active = item === button;
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
            });
            document.documentElement.lang = lang;
        });
    });

    initMap();
});

function scrollSlide(event, direction) {
    event?.preventDefault();
    const container = event?.currentTarget?.closest('.horizontal-slider')?.querySelector('.slider-container') || document.querySelector('.slider-container');
    if (!container) return;
    const slide = container.querySelector('.slide');
    const gap = parseFloat(getComputedStyle(container).gap) || 20;
    container.scrollBy({ left: direction * ((slide?.getBoundingClientRect().width || 280) + gap), behavior: 'smooth' });
}

function initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer || typeof L === 'undefined') return;
    const map = L.map('map', { zoomControl: true, scrollWheelZoom: true, attributionControl: true, minZoom: 10, maxZoom: 14 }).setView([3.4516, -76.5320], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 19 }).addTo(map);

    // subsection is the card index within its section; slide is the experience index in that card.
    const points = [
        { name: 'Torre de Cali', coords: [3.4488, -76.5288], category: 'edifications', type: 'Edificación', section: 'iconic-places', subsection: 0 },
        { name: 'Monumento a Simón Bolívar', coords: [3.4560, -76.5323], category: 'edifications', type: 'Edificación', section: 'iconic-places', subsection: 0, slide: 0 },
        { name: 'La Ermita', coords: [3.4414, -76.5339], category: 'edifications', type: 'Edificación', section: 'iconic-places', subsection: 0, slide: 1 },
        { name: 'Monumento a la Solidaridad', coords: [3.4461, -76.5320], category: 'edifications', type: 'Edificación', section: 'iconic-places', subsection: 0, slide: 2 },
        { name: 'Plazoleta Jairo Varela', coords: [3.4569, -76.5352], category: 'parks', type: 'Parque', section: 'iconic-places', subsection: 1, slide: 0 },
        { name: 'Parque de los Gatos', coords: [3.4320, -76.5471], category: 'parks', type: 'Parque', section: 'iconic-places', subsection: 1, slide: 1 },
        { name: 'Parque Artesanal Loma de la Cruz', coords: [3.4705, -76.5480], category: 'parks', type: 'Parque', section: 'iconic-places', subsection: 1, slide: 2 },
        { name: 'Museo de la Salsa', coords: [3.4476, -76.5388], category: 'locations', type: 'Lugar', section: 'experiences', subsection: 0, slide: 0 },
        { name: 'Zoológico de Cali', coords: [3.4610, -76.5450], category: 'locations', type: 'Lugar', section: 'experiences', subsection: 0, slide: 1 },
        { name: 'Museo Caliwood', coords: [3.4590, -76.5392], category: 'locations', type: 'Lugar', section: 'experiences', subsection: 0, slide: 2 },
        { name: 'Monumento a Cristo Rey', coords: [3.4328, -76.5451], category: 'viewpoints', type: 'Mirador', section: 'experiences', subsection: 1, slide: 0 },
        { name: 'Mirador Sebastián de Belalcázar', coords: [3.4356, -76.5319], category: 'viewpoints', type: 'Mirador', section: 'experiences', subsection: 1, slide: 1 },
        { name: 'Cerro de las Tres Cruces', coords: [3.4487, -76.5317], category: 'viewpoints', type: 'Mirador', section: 'experiences', subsection: 1, slide: 2 }
    ];
    const colors = { edifications: '#dc3545', parks: '#28a745', locations: '#ffc107', viewpoints: '#17a2b8' };
    const markers = [];
    const bounds = [];

    const goToExperience = (point) => {
        const section = document.getElementById(point.section);
        const subsection = section?.querySelectorAll('.subsection')[point.subsection];
        if (!section || !subsection) return;
        section.querySelectorAll('.subsection').forEach((card) => {
            const open = card === subsection;
            card.classList.toggle('is-open', open);
            card.querySelector('.subsection-title')?.setAttribute('aria-expanded', String(open));
        });
        const slides = subsection.querySelectorAll('.slide');
        const target = Number.isInteger(point.slide) ? slides[point.slide] : subsection.querySelector('.subsection-image') || subsection.querySelector('.subsection-title');
        if (Number.isInteger(point.slide) && target) {
            const slider = target.closest('.slider-container');
            slider?.scrollTo({ left: target.offsetLeft - (slider.firstElementChild?.offsetLeft || 0), behavior: 'smooth' });
        }
        if (target) {
            target.style.scrollMarginTop = '90px';
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    points.forEach((point) => {
        const marker = L.circleMarker(point.coords, { radius: 9, color: '#ffffff', weight: 2, fillColor: colors[point.category], fillOpacity: 0.9, category: point.category }).addTo(map);
        marker.bindPopup(`<div class="map-popover"><strong>${point.name}</strong><span>${point.type}</span><small>Double-click marker to view experience</small></div>`, { closeButton: true, className: 'custom-map-popup', offset: [0, -10] });
        marker.bindTooltip(point.type, { direction: 'top', opacity: 0.9, className: 'custom-map-tooltip' });
        marker.on('dblclick', (event) => {
            L.DomEvent.stopPropagation(event);
            goToExperience(point);
        });
        markers.push(marker);
        bounds.push(point.coords);
    });

    const applyMapFilter = (filter) => markers.forEach((marker) => {
        const visible = filter === 'all' || marker.options.category === filter;
        marker.setStyle({ opacity: visible ? 1 : 0.2, fillOpacity: visible ? 0.9 : 0.2, weight: visible ? 2 : 1 });
    });
    document.querySelectorAll('.legend-item').forEach((item) => item.addEventListener('click', () => {
        document.querySelectorAll('.legend-item').forEach((legendItem) => legendItem.classList.toggle('active', legendItem === item));
        applyMapFilter(item.dataset.filter || 'all');
    }));
    if (bounds.length) map.fitBounds(bounds, { padding: [30, 30] });
    map.setMinZoom(10);
    map.setMaxZoom(14);
    applyMapFilter('all');
}
