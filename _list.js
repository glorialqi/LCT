    (() => {
      const toast = document.getElementById('toast');
      let toastTimer;
      const showToast = (message) => {
        clearTimeout(toastTimer);
        toast.textContent = message;
        toast.classList.add('show');
        toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
      };

      document.querySelectorAll('[data-toast]').forEach((button) => {
        button.addEventListener('click', () => showToast(button.dataset.toast));
      });

      const queryBody = document.getElementById('queryBody');
      const queryToggle = document.getElementById('queryToggle');
      queryToggle.addEventListener('click', () => {
        const collapsed = queryBody.classList.toggle('collapsed');
        queryToggle.textContent = collapsed ? '展开' : '收起';
        queryToggle.setAttribute('aria-expanded', String(!collapsed));
      });

      const qOrderNo = document.getElementById('q-order-no');
      const qConsignmentNo = document.getElementById('q-consignment-no');
      const qCustomer = document.getElementById('q-customer');
      const qStatus = document.getElementById('q-status');
      const qBusiness = document.getElementById('q-business');
      const qDate = document.getElementById('q-date');
      const rows = Array.from(document.querySelectorAll('#orderRows tr'));
      const emptyState = document.getElementById('emptyState');
      const resultCount = document.getElementById('resultCount');
      const totalCount = document.getElementById('totalCount');

      const normalize = (value) => (value || '').trim().toLowerCase();
      const runQuery = () => {
        const orderNo = normalize(qOrderNo.value);
        const consignmentNo = normalize(qConsignmentNo.value);
        const customer = normalize(qCustomer.value);
        const status = normalize(qStatus.value);
        const business = normalize(qBusiness.value);
        const date = qDate.value;
        let visible = 0;
        rows.forEach((row) => {
          const match =
            (!orderNo || row.dataset.orderNo.toLowerCase().includes(orderNo)) &&
            (!consignmentNo || row.dataset.consignment.toLowerCase().includes(consignmentNo)) &&
            (!customer || row.dataset.customer.toLowerCase().includes(customer)) &&
            (!status || row.dataset.status.toLowerCase() === status) &&
            (!business || row.dataset.business.toLowerCase() === business) &&
            (!date || row.dataset.date === date);
          row.hidden = !match;
          if (match) visible += 1;
        });
        emptyState.hidden = visible !== 0;
        resultCount.textContent = String(visible);
        totalCount.textContent = String(visible);
        showToast('查询完成，共 ' + visible + ' 条结果');
      };

      document.getElementById('runQuery').addEventListener('click', runQuery);
      document.getElementById('resetQuery').addEventListener('click', () => {
        [qOrderNo, qConsignmentNo, qCustomer, qStatus, qBusiness, qDate].forEach((input) => {
          input.value = '';
        });
        rows.forEach((row) => { row.hidden = false; });
        emptyState.hidden = true;
        resultCount.textContent = String(rows.length);
        totalCount.textContent = String(rows.length);
        showToast('查询条件已重置');
      });
      document.querySelectorAll('#queryBody input').forEach((input) => {
        input.addEventListener('keydown', (event) => {
          if (event.key === 'Enter') runQuery();
        });
      });

      const prototypeToggle = document.getElementById('prototypeToggle');
      const prototypeNote = document.getElementById('prototypeNote');
      prototypeToggle.addEventListener('click', () => {
        const open = prototypeNote.classList.toggle('open');
        prototypeToggle.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          prototypeNote.classList.remove('open');
          prototypeToggle.setAttribute('aria-expanded', 'false');
        }
      });
    })();
