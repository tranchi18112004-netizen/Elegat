const CONFIG = {
    STORAGE_KEY: 'elegat_cms_data_v7',
    DEFAULT_DATA: {
        services: [
            { id: 1, title: "Nesciunt Mete", desc: "Provident nihil minus quam omnis maiores..." },
            { id: 2, title: "Eosle Commodi", desc: "Ut autem aut non a. Sint sit facilis nam..." },
            { id: 3, title: "Ledo Markt", desc: "Ut excepturi voluptatem eisi sed..." },
            { id: 4, title: "Asperiores Commodit", desc: "Non et temporibus minus omnis sed..." },
            { id: 5, title: "Velit Doloremque", desc: "Cumque et suscipit saepe..." },
            { id: 6, title: "Dolori Architecto", desc: "Hic molestias ea quibusdam eos..." }
        ],
        testimonials: [
            { id: 1, name: "Matt Brandon", role: "Freelancer", img: "https://media.licdn.com/dms/image/v2/D5603AQH3H5lagFvHFA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1679056793279?e=2147483647&v=beta&t=NmiK0eKPnXq-CKFP9uHSoxPM7qjGCDBaiH6m1uwJGrc", quote: "Fugiat enim eram quae cillum dolore..." },
            { id: 2, name: "John Larson", role: "Entrepreneur", img: "https://i1.au.reastatic.net/192x192-gravity=north,quality=90/0e47f0b1ee3b064e323f63c576fc2e141a2ad0ed080981c5a7ff7ed99c9a06b5/main.jpg", quote: "Quis quorum aliqua sint quem legam..." },
            { id: 3, name: "Saul Goodman", role: "CEO & Founder", img: "https://streamrealty.com/wp-content/uploads/2024/03/Matt-Brandon.webp", quote: "Proin iaculis purus consequat sem cure..." }
        ],
        portfolio: [
            { id: 1, url: "https://images.unsplash.com/photo-1595388709985-ad3748c82710?w=600" },
            { id: 2, url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" },
            { id: 3, url: "https://images.unsplash.com/photo-1657711772204-c90a591ad1e4?w=600" },
            { id: 4, url: "https://plus.unsplash.com/premium_photo-1680623400141-7e129b7c56d0?w=600" },
            { id: 5, url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800" },
            { id: 6, url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800" },
            { id: 7, url: "https://images.unsplash.com/photo-1507955987999-df4864ee80d4?w=600" },
            { id: 8, url: "https://images.unsplash.com/photo-1525598912003-663126343e1f?w=600" },
            { id: 9, url: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600" },
            { id: 10, url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600" },
            { id: 11, url: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=800" },
            { id: 12, url: "https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=600" }
        ]
    }
};

/* ====================== STORAGE ====================== */
const Storage = {
    get() {
        try {
            const data = localStorage.getItem(CONFIG.STORAGE_KEY);
            return data ? JSON.parse(data) : this.reset();
        } catch { return this.reset(); }
    },
    save(data) {
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(data));
        document.dispatchEvent(new Event('cmsDataChanged'));
    },
    reset() {
        this.save(CONFIG.DEFAULT_DATA);
        return CONFIG.DEFAULT_DATA;
    },
    upsert(key, item) {
        const data = this.get();
        const idx = data[key].findIndex(i => i.id === item.id);
        if (idx > -1) {
            data[key][idx] = item;
        } else {
            item.id = Date.now();
            data[key].push(item);
        }
        this.save(data);
    },
    delete(key, id) {
        const data = this.get();
        data[key] = data[key].filter(i => i.id !== id);
        this.save(data);
    }
};

/* ====================== RENDERER ====================== */
const Renderer = {
    service(item, index) {
        const icons = ["fas fa-chart-line","fas fa-broadcast-tower","fas fa-leaf","fas fa-cube","fas fa-file-alt","fas fa-comments"];
        return `<div class="col-lg-4 col-md-6">
            <div class="p-4 p-md-5 border rounded bg-white h-100 text-center">
                <div class="d-inline-flex justify-content-center align-items-center mb-4 p-3 bg-success rounded" style="width:60px;height:60px">
                    <i class="${icons[index % 6]} text-white fs-4"></i>
                </div>
                <h5 class="fw-bold text-secondary mb-3">${item.title}</h5>
                <p class="text-muted small">${item.desc}</p>
            </div>
        </div>`;
    },
    testimonial(item, index) {
        return `<div class="col-lg-4 col-md-6 ${index >= 1 ? 'd-none d-md-block' : ''}">
            <div class="p-4 bg-white rounded shadow-sm">
                <p class="fst-italic text-secondary mb-4">
                    <i class="fas fa-quote-left text-success me-2 fs-5"></i>
                    ${item.quote}
                    <i class="fas fa-quote-right text-success ms-2 fs-5"></i>
                </p>
                <div class="text-start pt-3">
                    <img src="${item.img}" class="rounded-circle mb-2" style="width:90px;height:90px;border:4px solid #fff;box-shadow:0 0 10px rgba(0,0,0,0.1);object-fit:cover" onerror="this.src='https://via.placeholder.com/90'">
                    <h5 class="fw-bold text-secondary mb-0">${item.name}</h5>
                    <span class="text-muted small">${item.role}</span>
                </div>
            </div>
        </div>`;
    },
    portfolioItem(item) {
        return `
            <div class="col-lg-4 col-md-6">
                <div class="overflow-hidden shadow-sm">
                    <img src="${item.url}" class="img-fluid w-100" style="height:300px;object-fit:cover;" alt="Portfolio Item">
                </div>
            </div>`;
    }
};

/* ====================== CMS APP ====================== */
const CMS = {
    init() {
        this.injectAdminPanel();
        this.bindEvents();
        this.renderAll();
    },

    injectAdminPanel() {
        if (document.getElementById('cms-admin-panel')) return;

        document.body.insertAdjacentHTML('beforeend', `
        <div id="cms-admin-panel" class="position-fixed" style="bottom:25px; right:25px; z-index:9999;">
            <button id="cms-toggle-btn" 
                    class="btn btn-success rounded-circle shadow-lg d-flex align-items-center justify-content-center border-0 position-relative overflow-hidden"
                    data-bs-toggle="modal" data-bs-target="#cmsModal"
                    style="width:58px; height:58px; transition:all 0.3s ease;">
                <i class="bi bi-gear-fill fs-4"></i>
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" 
                      style="font-size:9px; display:none;" id="cms-notification">
                    ●
                </span>
            </button>
        </div>

        <div class="modal fade" id="cmsModal" tabindex="-1" data-bs-backdrop="static">
            <div class="modal-dialog modal-lg modal-dialog-scrollable">
                <div class="modal-content shadow-lg border-0 rounded-4 overflow-hidden">
                    <div class="modal-header text-white position-relative" style="background: linear-gradient(135deg, #28a745, #20c997); padding: 1rem 1.5rem;">
                        <h5 class="modal-title fw-bold fs-5">
                            <i class="bi bi-gear-fill me-2"></i> Quản trị nội dung
                        </h5>
                        <button type="button" id="cms-close-btn" class="btn-close btn-close-white position-absolute end-0 me-4" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    
                    <div class="modal-body p-4" style="background:#f8f9fa;">
                        <ul class="nav nav-pills nav-fill mb-4 gap-2" role="tablist">
                            <li class="nav-item">
                                <a class="nav-link active rounded-pill px-4" data-bs-toggle="tab" href="#tab-services">
                                    <i class="bi bi-briefcase me-1"></i> Services
                                </a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link rounded-pill px-4" data-bs-toggle="tab" href="#tab-testimonials">
                                    <i class="bi bi-chat-quote me-1"></i> Testimonials
                                </a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link rounded-pill px-4" data-bs-toggle="tab" href="#tab-portfolio">
                                    <i class="bi bi-images me-1"></i> Portfolio
                                </a>
                            </li>
                        </ul>

                        <div class="tab-content">
                            <!-- Services -->
                            <div id="tab-services" class="tab-pane fade show active">
                                <form id="form-service" class="bg-white p-4 rounded-3 shadow-sm mb-4">
                                    <h6 class="text-success fw-bold mb-3">Dịch vụ</h6>
                                    <input type="hidden" name="id">
                                    <div class="mb-3">
                                        <input name="title" class="form-control form-control-sm" placeholder="Tiêu đề dịch vụ" required>
                                    </div>
                                    <div class="mb-3">
                                        <textarea name="desc" class="form-control form-control-sm" rows="3" placeholder="Mô tả ngắn gọn" required></textarea>
                                    </div>
                                    <div class="text-end">
                                        <button type="submit" class="btn btn-success btn-sm px-4">Lưu</button>
                                        <button type="button" class="btn btn-outline-secondary btn-sm" onclick="CMS.resetForm('service')">Hủy</button>
                                    </div>
                                </form>
                                <div id="services-list" class="list-group list-group-flush"></div>
                            </div>

                            <!-- Testimonials -->
                            <div id="tab-testimonials" class="tab-pane fade">
                                <form id="form-testimonial" class="bg-white p-4 rounded-3 shadow-sm mb-4">
                                    <h6 class="text-success fw-bold mb-3">Lời chứng thực</h6>
                                    <input type="hidden" name="id">
                                    <div class="row g-3">
                                        <div class="col-md-6"><input name="name" class="form-control form-control-sm" placeholder="Họ tên" required></div>
                                        <div class="col-md-6"><input name="role" class="form-control form-control-sm" placeholder="Chức vụ" required></div>
                                        <div class="col-12"><input name="img" class="form-control form-control-sm" placeholder="URL ảnh[](https://...)" required></div>
                                        <div class="col-12"><textarea name="quote" class="form-control form-control-sm" rows="4" placeholder="Lời nhận xét" required></textarea></div>
                                    </div>
                                    <div class="text-end mt-3">
                                        <button type="submit" class="btn btn-success btn-sm px-4">Lưu</button>
                                        <button type="button" class="btn btn-outline-secondary btn-sm" onclick="CMS.resetForm('testimonial')">Hủy</button>
                                    </div>
                                </form>
                                <div id="testimonials-list" class="list-group list-group-flush"></div>
                            </div>

                            <!-- Portfolio -->
                            <div id="tab-portfolio" class="tab-pane fade">
                                <form id="form-portfolio" class="bg-white p-4 rounded-3 shadow-sm mb-4">
                                    <h6 class="text-success fw-bold mb-3">Ảnh Portfolio</h6>
                                    <input type="hidden" name="id">
                                    <div class="mb-3">
                                        <input name="url" type="url" class="form-control form-control-sm" placeholder="Dán link ảnh vào đây" required>
                                    </div>
                                    <div class="text-end">
                                        <button type="submit" class="btn btn-success btn-sm px-4">Lưu ảnh</button>
                                        <button type="button" class="btn btn-outline-secondary btn-sm" onclick="CMS.resetForm('portfolio')">Hủy</button>
                                    </div>
                                </form>
                                <div id="portfolio-list" class="list-group list-group-flush"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- CSS TÙY CHỈNH CHO NÚT ĐẸP HƠN -->
        <style>
            #cms-toggle-btn:hover {
                transform: rotate(90deg) scale(1.1);
                box-shadow: 0 10px 25px rgba(40,167,69,0.5) !important;
            }
            #cms-toggle-btn:active {
                transform: scale(0.95);
            }
            .nav-pills .nav-link {
                background: #e9ecef;
                color: #495057;
                font-weight: 500;
            }
            .nav-pills .nav-link.active {
                background: linear-gradient(135deg, #28a745, #20c997);
                color: white;
            }
            .list-group-item {
                border-left: 4px solid #28a745;
                transition: all 0.2s;
            }
            .list-group-item:hover {
                background: #f0f8ff;
                border-left-color: #20c997;
            }
        </style>
        `);
    },

    bindEvents() {
        document.addEventListener('cmsDataChanged', () => this.renderAll());

        // Services
        document.getElementById('form-service')?.addEventListener('submit', e => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.target));
            if (data.id) data.id = Number(data.id);
            Storage.upsert('services', data);
            this.resetForm('service');
        });

        // Testimonials
        document.getElementById('form-testimonial')?.addEventListener('submit', e => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.target));
            if (data.id) data.id = Number(data.id);
            Storage.upsert('testimonials', data);
            this.resetForm('testimonial');
        });

        // Portfolio
        document.getElementById('form-portfolio')?.addEventListener('submit', e => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.target));
            if (data.id) data.id = Number(data.id);
            Storage.upsert('portfolio', data);
            this.resetForm('portfolio');
        });
    },

    renderAll() {
        const data = Storage.get();

        // Render Services
        const servicesRow = document.querySelector('.services-section .row.g-4');
        if (servicesRow) servicesRow.innerHTML = data.services.map((s,i) => Renderer.service(s,i)).join('');

        // Render Testimonials
        const testiRow = document.querySelector('.testimonials-section .row.g-4');
        if (testiRow) testiRow.innerHTML = data.testimonials.map((t,i) => Renderer.testimonial(t,i)).join('');

        // Render Portfolio trên trang
        const portfolioRow = document.querySelector('.portfolio-section .row.g-4');
        if (portfolioRow) {
            portfolioRow.innerHTML = data.portfolio.map(item => Renderer.portfolioItem(item)).join('');
        }

        // Render danh sách trong admin
        document.getElementById('services-list').innerHTML = data.services.map(s => `
            <div class="list-group-item d-flex justify-content-between py-3">
                <div><strong>${s.title}</strong><br><small class="text-muted">${s.desc.substring(0,60)}...</small></div>
                <div>
                    <button class="btn btn-sm btn-warning me-1" onclick="CMS.edit('services',${s.id})">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="CMS.remove('services',${s.id})">Xóa</button>
                </div>
            </div>`).join('');

        document.getElementById('testimonials-list').innerHTML = data.testimonials.map(t => `
            <div class="list-group-item d-flex justify-content-between align-items-center py-3">
                <div class="d-flex align-items-center">
                    <img src="${t.img}" class="rounded-circle me-3" width="40" height="40" onerror="this.src='https://via.placeholder.com/40'">
                    <div><strong>${t.name}</strong><br><small class="text-muted">${t.role}</small></div>
                </div>
                <div>
                    <button class="btn btn-sm btn-warning me-1" onclick="CMS.edit('testimonials',${t.id})">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="CMS.remove('testimonials',${t.id})">Xóa</button>
                </div>
            </div>`).join('');

        // Render Portfolio trong admin
        document.getElementById('portfolio-list').innerHTML = data.portfolio.map(item => `
            <div class="list-group-item d-flex justify-content-between align-items-center py-3">
                <div class="d-flex align-items-center">
                    <img src="${item.url}" class="me-3 rounded shadow" width="80" height="60" style="object-fit:cover;" onerror="this.src='https://via.placeholder.com/80x60'">
                    <div class="text-truncate" style="max-width:300px;">${item.url}</div>
                </div>
                <div>
                    <button class="btn btn-sm btn-warning me-1" onclick="CMS.edit('portfolio',${item.id})">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="CMS.remove('portfolio',${item.id})">Xóa</button>
                </div>
            </div>`).join('');
    },

    edit(type, id) {
        const key = type;
        const item = Storage.get()[key].find(i => i.id === id);
        const formId = `form-${type === 'portfolio' ? 'portfolio' : type === 'services' ? 'service' : 'testimonial'}`;
        const form = document.getElementById(formId);
        if (!item || !form) return;

        Object.keys(item).forEach(k => {
            const input = form.querySelector(`[name="${k}"]`);
            if (input) input.value = item[k] || '';
        });
    },

    remove(type, id) {
        if (confirm('Xóa mục này thật chứ?')) {
            Storage.delete(type, id);
        }
    },

    resetForm(type) {
        const formId = type === 'service' ? 'form-service' : type === 'testimonial' ? 'form-testimonial' : 'form-portfolio';
        const form = document.getElementById(formId);
        if (form) {
            form.reset();
            form.querySelector('[name="id"]')?.removeAttribute('value');
        }
    }
};

document.addEventListener('DOMContentLoaded', () => CMS.init());