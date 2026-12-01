(() => {
  const PROJECT_DETAILS = {
    bookora: {
      tech: 'React · ASP.NET Core Web API (.NET 8) · SQL Server',
      title: 'Sàn thương mại điện tử chuyên kinh doanh sách (Bookora)',
      role: 'Trực tiếp phát triển giao diện & logic khách hàng (Chi tiết sản phẩm, Lịch sử đơn hàng, Thanh toán VietQR, Hủy đơn đa shop) và thực hiện kiểm thử chức năng + đối chiếu dữ liệu SQL Server.',
      features: [
        'Trang chi tiết sản phẩm hỗ trợ biến thể 2 tầng (bản thường / bản đặc biệt), đánh giá & báo cáo.',
        'Luồng đặt hàng đa gian hàng, áp dụng đồng thời Voucher Shop & Voucher Toàn Sàn.',
        'Thanh toán COD & chuyển khoản VietQR kèm cơ chế giữ tiền ký quỹ 72 giờ trước khi quyết toán cho Seller.',
      ],
      testCases: [
        { id: 'TC_BK_01', name: 'Áp dụng đồng thời Voucher Shop và Voucher Toàn Sàn đủ điều kiện tối thiểu', result: 'Pass' },
        { id: 'TC_BK_02', name: 'Tách đơn hàng theo từng Shop khi giỏ hàng chứa sản phẩm từ nhiều người bán', result: 'Pass' },
        { id: 'TC_BK_03', name: 'Kiểm tra trạng thái thanh toán VietQR & cập nhật tồn kho trong SQL Server', result: 'Pass' },
        { id: 'TC_BK_04', name: 'Kiểm thử Responsive đa màn hình cho thẻ sản phẩm & giỏ hàng trên Chrome/Edge', result: 'Pass' },
      ],
      demoUrl: 'https://bookora-ecommerce-fullstack.vercel.app',
      githubUrl: 'https://github.com/nh467440-rgb/bookora-ecommerce-fullstack',
    },
    house88: {
      tech: 'ASP.NET Core 8 MVC · PostgreSQL / SQL Server',
      title: 'Website Quản lý và Cho thuê phòng trọ (House88)',
      role: 'Điều phối nhóm, thiết kế CSDL quản lý phòng – khách thuê – chỉ số điện nước; phân tích tài liệu đặc tả yêu cầu (SRS) viết bộ Test Case, thực hiện UI Testing và lập Bug Report.',
      features: [
        'Tìm kiếm & lọc phòng trọ theo khu vực, loại hình, mức giá và từ khóa.',
        'Luồng gửi yêu cầu thuê phòng, quét QR đặt cọc và duyệt yêu cầu phía Admin.',
        'Cổng Khách Thuê theo dõi hợp đồng, hóa đơn điện nước hàng tháng và gửi yêu cầu sửa chữa.',
      ],
      testCases: [
        { id: 'TC_NT_01', name: 'Đăng ký / Đặt phòng và kiểm tra ràng buộc dữ liệu đầu vào (SĐT, CCCD, ngày nhận)', result: 'Pass' },
        { id: 'TC_NT_02', name: 'Tính tổng tiền hóa đơn dựa trên chỉ số điện/nước cũ – mới và phí dịch vụ', result: 'Pass' },
        { id: 'TC_NT_03', name: 'Kiểm thử chuyển trạng thái phòng (Trống -> Đang xử lý -> Đã thuê) khi Admin duyệt cọc', result: 'Pass' },
      ],
      demoUrl: '',
      githubUrl: 'https://github.com/Duc-Tam-gitH/BaiCuoiKy',
    },
    watch: {
      tech: 'ASP.NET · SQL Server',
      title: 'Website Bán đồng hồ trực tuyến',
      role: 'Xây dựng chức năng danh mục sản phẩm, giỏ hàng & đơn hàng; áp dụng kỹ thuật Phân vùng tương đương & Giá trị biên để kiểm thử Input Validation trên các biểu mẫu và kiểm tra dữ liệu SQL.',
      features: [
        'Hiển thị danh mục đồng hồ theo thương hiệu, khoảng giá và thông số sản phẩm.',
        'Giỏ hàng, cập nhật số lượng theo tồn kho và luồng tạo đơn đặt hàng.',
        'Xác thực biểu mẫu đăng ký, đăng nhập và thông tin nhận hàng.',
      ],
      testCases: [
        { id: 'TC_DH_01', name: 'Kiểm thử giá trị biên cho số lượng đặt mua (0, 1, tồn kho tối đa, vượt tồn kho)', result: 'Pass' },
        { id: 'TC_DH_02', name: 'Phân vùng tương đương cho định dạng Email, Số điện thoại và Mật khẩu trên form', result: 'Pass' },
        { id: 'TC_DH_03', name: 'Kiểm tra lưu đơn hàng vào bảng DonHang / ChiTietDonHang trong SQL Server', result: 'Pass' },
      ],
      demoUrl: '',
      githubUrl: '',
    },
  };

  const toastEl = document.getElementById('toast');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const modal = document.getElementById('projectModal');
  const modalTechLabel = document.getElementById('modalTechLabel');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalFooter = document.getElementById('modalFooter');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  // Mobile Menu
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(val);
        } else {
          const t = document.createElement('textarea');
          t.value = val;
          t.style.position = 'fixed';
          t.style.opacity = '0';
          document.body.appendChild(t);
          t.select();
          document.execCommand('copy');
          document.body.removeChild(t);
        }
        showToast(`Đã sao chép: ${val}`);
      } catch {
        showToast(`Email: ${val}`);
      }
    });
  });

  // Pending demo links
  document.querySelectorAll('[data-pending-demo]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`Link "${a.dataset.pendingDemo}" đang được cập nhật — mời bạn xem Chi tiết & Test Case!`);
    });
  });

  // Modal helpers
  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    modalTechLabel.textContent = data.tech;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <div class="modal-block">
        <h4>Vai trò &amp; Đóng góp cá nhân</h4>
        <p>${data.role}</p>
      </div>
      <div class="modal-block">
        <h4>Các tính năng chính đã tham gia</h4>
        <ul class="detail-bullets">
          ${data.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      </div>
      <div class="modal-block">
        <h4>Mẫu Test Case đã thiết kế &amp; thực thi</h4>
        <table class="modal-tc-table">
          <thead>
            <tr><th>Mã TC</th><th>Nội dung kiểm thử</th><th>Kết quả</th></tr>
          </thead>
          <tbody>
            ${data.testCases
              .map(
                (tc) => `
              <tr>
                <td><strong>${tc.id}</strong></td>
                <td>${tc.name}</td>
                <td><span class="tc-pass">${tc.result}</span></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    const links = [];
    if (data.demoUrl) {
      links.push(`<a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Mở Live Demo</a>`);
    }
    if (data.githubUrl) {
      links.push(`<a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Xem GitHub</a>`);
    }
    links.push(`<button type="button" class="btn btn-outline" id="modalCloseFooterBtn">Đóng</button>`);
    modalFooter.innerHTML = links.join('');

    document.getElementById('modalCloseFooterBtn')?.addEventListener('click', closeModal);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) closeModal();
  });
})();
