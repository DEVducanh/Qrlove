/* ============================================================
   Điều khiển màn đếm ngược và phần chạy chữ.
   Bạn không cần sửa file này — nội dung nằm ở config.js.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Đọc cấu hình, có giá trị mặc định để không bao giờ vỡ ---------- */

  const C = window.CAU_HINH || {};

  const soGiayDem = Math.max(0, Number(C.demNguoc ?? 3));
  const cacCau    = Array.isArray(C.cacCau) ? C.cacCau : [];
  const cauCuoi   = (C.cauCuoi || '').trim();
  const chuKy     = (C.chuKy   || '').trim();
  const coTimBay  = C.timBay !== false;
  const coXemLai  = C.chonXemLai !== false;
  const fileNhac  = (C.nhacNen || '').trim();

  const itChuyenDong = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Các phần tử trên trang ---------- */

  const manDem    = document.getElementById('man-dem');
  const manChu    = document.getElementById('man-chu');
  const soDem     = document.getElementById('so-dem');
  const loiNhac   = document.getElementById('loi-nhac');
  const danhSach  = document.getElementById('danh-sach');
  const nenTim    = document.getElementById('nen-tim');
  const nutNhac   = document.getElementById('nut-nhac');

  /* Hình bay ở nền: emoji, hoặc tên file ảnh nếu bạn tự bỏ ảnh vào thư mục */
  const dsHinh = (Array.isArray(C.hinhBay) && C.hinhBay.length)
    ? C.hinhBay
    : ['🎀', '💗', '🐱', '🌸', '💕'];

  const laFileAnh = (s) => /\.(png|jpe?g|gif|webp|svg)$/i.test(s);

  const cho    = (ms) => new Promise((xong) => setTimeout(xong, ms));
  const bocTham = (min, max) => min + Math.random() * (max - min);

  /* ---------- Chuẩn bị trang ---------- */

  if (C.tieuDe) document.title = C.tieuDe;
  loiNhac.textContent = C.loiNhac || '';

  if (coTimBay && !itChuyenDong) taoTimNen();
  if (fileNhac) chuanBiNhac(fileNhac);

  /* ---------- Chạy ---------- */

  dienKich();

  /* Câu đang hiện giữa màn hình */
  let cauHienTai = null;

  async function dienKich() {
    await demNguoc();
    doiMan();
    await chayChu();
    await hienDoanKet();
  }

  /* ---------- Màn đếm ngược ---------- */

  async function demNguoc() {
    for (let n = soGiayDem; n >= 1; n--) {
      soDem.textContent = String(n);
      soDem.classList.remove('nhay');
      void soDem.offsetWidth;          // buộc trình duyệt vẽ lại để chạy lại hiệu ứng
      soDem.classList.add('nhay');
      await cho(900);
    }
  }

  function doiMan() {
    manDem.classList.remove('hien');
    manChu.classList.add('hien');
  }

  /* ---------- Chạy từng câu ---------- */

  async function chayChu() {
    for (const muc of cacCau) {
      const noiDung = (muc && muc.chu != null ? String(muc.chu) : '').trim();
      const doiTiep = Math.max(300, Number(muc && muc.cho != null ? muc.cho : 2000));

      // Câu vừa đọc mờ đi và biến mất trước khi câu mới hiện ra
      await xoaCauHienTai();

      // Câu rỗng = một khoảng lặng, màn hình để trống một nhịp
      if (noiDung !== '') await hienMotCau(noiDung);

      await cho(doiTiep);
    }
  }

  async function hienMotCau(noiDung) {
    const cau = taoThe('p', 'cau');
    cau.textContent = noiDung;
    danhSach.appendChild(cau);

    await tiepKhungHinh();               // chờ 1 khung hình để hiệu ứng chạy
    cau.classList.add('hien');
    cauHienTai = cau;
    return cau;
  }

  /* Cho câu đang hiện mờ dần, trôi lên rồi bỏ khỏi trang */
  function xoaCauHienTai() {
    const cau = cauHienTai;
    if (!cau) return Promise.resolve();

    cauHienTai = null;
    cau.classList.remove('hien');
    cau.classList.add('roi-di');
    setTimeout(() => cau.remove(), 1000);

    // Chờ một nhịp cho câu cũ mờ bớt rồi câu mới mới hiện lên
    return cho(itChuyenDong ? 200 : 450);
  }

  /* ---------- Đoạn kết ---------- */

  async function hienDoanKet() {
    await xoaCauHienTai();

    // Chờ câu trước tan hẳn rồi mới dựng đoạn kết. Giữa các câu thường thì
    // hai câu giao thoa nhau cho mượt, nhưng câu kết cần vào một mình.
    await cho(itChuyenDong ? 100 : 520);

    // Dựng sẵn cả khối kết rồi mới hiện dần từng dòng,
    // như vậy chữ không bị nhảy khi thêm dòng mới.
    const ket = taoThe('div', 'ket');
    danhSach.appendChild(ket);

    // Câu cuối dài thì hạ cỡ chữ xuống, không thì tràn màn hình điện thoại
    const dongCuoi = cauCuoi
      ? taoThe('p', 'cau cau--cuoi' + (cauCuoi.length > 55 ? ' dai' : ''))
      : null;
    if (dongCuoi) {
      dongCuoi.textContent = cauCuoi;
      ket.appendChild(dongCuoi);
    }

    const dongKy = chuKy ? taoThe('p', 'cau chu-ky') : null;
    if (dongKy) {
      dongKy.textContent = chuKy;
      ket.appendChild(dongKy);
    }

    const nut = coXemLai ? taoThe('button', 'nut-lai') : null;
    if (nut) {
      nut.type = 'button';
      nut.textContent = 'Xem lại từ đầu';
      nut.addEventListener('click', batDauLai);
      ket.appendChild(nut);
    }

    await tiepKhungHinh();

    if (dongCuoi) {
      dongCuoi.classList.add('hien');
      if (!itChuyenDong) bungTim();
      await cho(1900);
    }

    if (dongKy) {
      dongKy.classList.add('hien');
      await cho(1300);
    }

    if (nut) nut.classList.add('hien');
  }

  function batDauLai() {
    danhSach.innerHTML = '';
    cauHienTai = null;
    manChu.classList.remove('hien');
    manDem.classList.add('hien');
    dienKich();
  }

  /* ---------- Hiệu ứng tim ---------- */

  /* Chia đều các hình rồi trộn thứ tự. Nếu bốc ngẫu nhiên thuần thì có lượt
     một hình không xuất hiện lần nào — mà con cua thì cần phải có. */
  function chiaDeuHinh(soLuong) {
    const ds = [];
    for (let i = 0; i < soLuong; i++) ds.push(dsHinh[i % dsHinh.length]);

    for (let i = ds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ds[i], ds[j]] = [ds[j], ds[i]];
    }
    return ds;
  }

  /* Trả về một hình bay: thẻ <img> nếu là file ảnh, không thì <span> emoji */
  function taoHinhBay(lop, hinh) {
    const chon = String(hinh);

    if (laFileAnh(chon)) {
      const anh = document.createElement('img');
      anh.className = lop;
      anh.src = chon;
      anh.alt = '';
      return anh;
    }

    const el = taoThe('span', lop);
    el.textContent = chon;
    return el;
  }

  function taoTimNen() {
    const soLuong = window.innerWidth < 560 ? 14 : 22;
    const hinh    = chiaDeuHinh(soLuong);

    for (let i = 0; i < soLuong; i++) {
      const tim = taoHinhBay('tim', hinh[i]);
      tim.style.setProperty('--x',         bocTham(0, 96).toFixed(2) + 'vw');
      tim.style.setProperty('--co',        bocTham(.8, 2).toFixed(2) + 'rem');
      tim.style.setProperty('--lech',      bocTham(-14, 14).toFixed(1) + 'vw');
      tim.style.setProperty('--quay',      bocTham(-60, 60).toFixed(0) + 'deg');
      tim.style.setProperty('--thoi-gian', bocTham(13, 26).toFixed(1) + 's');
      tim.style.setProperty('--tre',       (-bocTham(0, 22)).toFixed(1) + 's');
      nenTim.appendChild(tim);
    }
  }

  function bungTim() {
    const hinh = chiaDeuHinh(26);

    for (let i = 0; i < 26; i++) {
      const tim = taoHinhBay('tim-no', hinh[i]);

      const goc    = bocTham(0, Math.PI * 2);
      const xa     = bocTham(130, 380);
      const giay   = bocTham(1.5, 2.6);

      tim.style.setProperty('--dx', `calc(-50% + ${(Math.cos(goc) * xa).toFixed(0)}px)`);
      tim.style.setProperty('--dy', `calc(-50% + ${(Math.sin(goc) * xa).toFixed(0)}px)`);
      tim.style.setProperty('--co', bocTham(1, 2.4).toFixed(2) + 'rem');
      tim.style.setProperty('--quay', bocTham(-180, 180).toFixed(0) + 'deg');
      tim.style.setProperty('--thoi-gian', giay.toFixed(2) + 's');

      document.body.appendChild(tim);
      setTimeout(() => tim.remove(), giay * 1000 + 200);
    }
  }

  /* ---------- Nhạc nền ---------- */

  function chuanBiNhac(duong) {
    const nhac  = new Audio(duong);
    nhac.loop   = true;
    nhac.volume = .55;

    nutNhac.hidden = false;

    // Trình duyệt điện thoại thường chặn tự phát, nên nếu bị chặn
    // thì để nút ở trạng thái tắt và chờ người ta bấm.
    nhac.play().catch(() => nutNhac.classList.add('tat'));

    nutNhac.addEventListener('click', () => {
      if (nhac.paused) {
        nhac.play().then(() => nutNhac.classList.remove('tat')).catch(() => {});
        nutNhac.setAttribute('aria-label', 'Tắt nhạc');
      } else {
        nhac.pause();
        nutNhac.classList.add('tat');
        nutNhac.setAttribute('aria-label', 'Bật nhạc');
      }
    });
  }

  /* ---------- Tiện ích nhỏ ---------- */

  function taoThe(ten, lop) {
    const el = document.createElement(ten);
    if (lop) el.className = lop;
    return el;
  }

  function tiepKhungHinh() {
    return new Promise((xong) => requestAnimationFrame(() => requestAnimationFrame(xong)));
  }
})();
