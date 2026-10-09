const API_URL = '/api/monhoc';

document.addEventListener('DOMContentLoaded', () => {
    loadMonHoc();
    document.getElementById('searchInput').addEventListener('keypress', e => {
        if (e.key === 'Enter') searchMonHoc();
    });
});

async function loadMonHoc(keyword = '') {
    try {
        const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Không tải được danh sách');
        renderTable(await res.json());
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function searchMonHoc() { loadMonHoc(document.getElementById('searchInput').value.trim()); }
function clearSearch() { document.getElementById('searchInput').value = ''; loadMonHoc(); }

function renderTable(list) {
    const tbody = document.getElementById('monHocTable');
    const emptyMsg = document.getElementById('emptyMsg');
    if (!list.length) { tbody.innerHTML = ''; emptyMsg.style.display = 'block'; return; }
    emptyMsg.style.display = 'none';
    tbody.innerHTML = list.map(m => `
        <tr>
            <td><strong>${m.maMon}</strong></td>
            <td>${m.tenMon}</td>
            <td>${m.soTinChi || 0}</td>
            <td>${m.moTa || ''}</td>
            <td>
                <button class="btn btn-warning" onclick="openEditModal('${m.id}')">Sửa</button>
                <button class="btn btn-danger" onclick="deleteMonHoc('${m.id}', '${m.tenMon}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

async function addMonHoc() {
    const data = {
        maMon: document.getElementById('maMon').value.trim(),
        tenMon: document.getElementById('tenMon').value.trim(),
        soTinChi: parseInt(document.getElementById('soTinChi').value) || 3,
        moTa: document.getElementById('moTa').value.trim()
    };
    if (!data.maMon || !data.tenMon) { alert('Vui lòng nhập Mã môn và Tên môn!'); return; }
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Thêm thất bại');
        alert('Thêm thành công!');
        resetAddForm(); loadMonHoc();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function resetAddForm() {
    document.getElementById('maMon').value = '';
    document.getElementById('tenMon').value = '';
    document.getElementById('soTinChi').value = '3';
    document.getElementById('moTa').value = '';
}

async function openEditModal(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Không tìm thấy');
        const m = await res.json();
        document.getElementById('editId').value = m.id;
        document.getElementById('editMaMon').value = m.maMon;
        document.getElementById('editTenMon').value = m.tenMon;
        document.getElementById('editSoTinChi').value = m.soTinChi || 0;
        document.getElementById('editMoTa').value = m.moTa || '';
        document.getElementById('editModal').classList.add('active');
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function closeEditModal() { document.getElementById('editModal').classList.remove('active'); }

async function updateMonHoc() {
    const id = document.getElementById('editId').value;
    const data = {
        maMon: document.getElementById('editMaMon').value.trim(),
        tenMon: document.getElementById('editTenMon').value.trim(),
        soTinChi: parseInt(document.getElementById('editSoTinChi').value) || 0,
        moTa: document.getElementById('editMoTa').value.trim()
    };
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Cập nhật thất bại');
        alert('Cập nhật thành công!');
        closeEditModal(); loadMonHoc();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

async function deleteMonHoc(id, name) {
    if (!confirm(`Xóa môn học "${name}"?`)) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Xóa thất bại (có thể đang có lớp HP dùng môn này)');
        alert('Đã xóa!'); loadMonHoc();
    } catch (err) { alert('Lỗi: ' + err.message); }
}