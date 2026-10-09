const API_URL = '/api/hocky';

document.addEventListener('DOMContentLoaded', () => {
    loadHocKy();
    document.getElementById('searchInput').addEventListener('keypress', e => {
        if (e.key === 'Enter') searchHocKy();
    });
});

async function loadHocKy(keyword = '') {
    try {
        const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Không tải được danh sách');
        renderTable(await res.json());
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function searchHocKy() { loadHocKy(document.getElementById('searchInput').value.trim()); }
function clearSearch() { document.getElementById('searchInput').value = ''; loadHocKy(); }

function getTrangThaiLabel(tt) {
    return { 'CHUA_MO': '⚪ Chưa mở', 'DANG_MO': '🟢 Đang mở', 'DA_DONG': '🔴 Đã đóng' }[tt] || tt;
}

function renderTable(list) {
    const tbody = document.getElementById('hocKyTable');
    const emptyMsg = document.getElementById('emptyMsg');
    if (!list.length) {
        tbody.innerHTML = '';
        emptyMsg.style.display = 'block';
        return;
    }
    emptyMsg.style.display = 'none';
    tbody.innerHTML = list.map(h => `
        <tr>
            <td><strong>${h.maHocKy}</strong></td>
            <td>${h.tenHocKy}</td>
            <td>${h.namHoc || ''}</td>
            <td>${h.ngayBatDau || ''}</td>
            <td>${h.ngayKetThuc || ''}</td>
            <td>${getTrangThaiLabel(h.trangThai)}</td>
            <td>
                <button class="btn btn-warning" onclick="openEditModal('${h.id}')">Sửa</button>
                <button class="btn btn-danger" onclick="deleteHocKy('${h.id}', '${h.tenHocKy}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

async function addHocKy() {
    const data = {
        maHocKy: document.getElementById('maHocKy').value.trim(),
        tenHocKy: document.getElementById('tenHocKy').value.trim(),
        namHoc: document.getElementById('namHoc').value.trim(),
        ngayBatDau: document.getElementById('ngayBatDau').value || null,
        ngayKetThuc: document.getElementById('ngayKetThuc').value || null,
        trangThai: document.getElementById('trangThai').value
    };
    if (!data.maHocKy || !data.tenHocKy) { alert('Vui lòng nhập Mã HK và Tên HK!'); return; }
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Thêm thất bại');
        alert('Thêm thành công!');
        resetAddForm(); loadHocKy();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function resetAddForm() {
    ['maHocKy', 'tenHocKy', 'namHoc', 'ngayBatDau', 'ngayKetThuc'].forEach(id =>
        document.getElementById(id).value = '');
    document.getElementById('trangThai').value = 'CHUA_MO';
}

async function openEditModal(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Không tìm thấy');
        const h = await res.json();
        document.getElementById('editId').value = h.id;
        document.getElementById('editMaHocKy').value = h.maHocKy;
        document.getElementById('editTenHocKy').value = h.tenHocKy;
        document.getElementById('editNamHoc').value = h.namHoc || '';
        document.getElementById('editNgayBatDau').value = h.ngayBatDau || '';
        document.getElementById('editNgayKetThuc').value = h.ngayKetThuc || '';
        document.getElementById('editTrangThai').value = h.trangThai || 'CHUA_MO';
        document.getElementById('editModal').classList.add('active');
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function closeEditModal() { document.getElementById('editModal').classList.remove('active'); }

async function updateHocKy() {
    const id = document.getElementById('editId').value;
    const data = {
        maHocKy: document.getElementById('editMaHocKy').value.trim(),
        tenHocKy: document.getElementById('editTenHocKy').value.trim(),
        namHoc: document.getElementById('editNamHoc').value.trim(),
        ngayBatDau: document.getElementById('editNgayBatDau').value || null,
        ngayKetThuc: document.getElementById('editNgayKetThuc').value || null,
        trangThai: document.getElementById('editTrangThai').value
    };
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Cập nhật thất bại');
        alert('Cập nhật thành công!');
        closeEditModal(); loadHocKy();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

async function deleteHocKy(id, name) {
    if (!confirm(`Xóa học kỳ "${name}"?`)) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Xóa thất bại');
        alert('Đã xóa!'); loadHocKy();
    } catch (err) { alert('Lỗi: ' + err.message); }
}