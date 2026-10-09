const API_URL = '/api/giangvien';

document.addEventListener('DOMContentLoaded', () => {
    loadGV();
    document.getElementById('searchInput').addEventListener('keypress', e => {
        if (e.key === 'Enter') searchGV();
    });
});

async function loadGV(keyword = '') {
    try {
        const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Không tải được danh sách');
        renderTable(await res.json());
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function searchGV() { loadGV(document.getElementById('searchInput').value.trim()); }
function clearSearch() { document.getElementById('searchInput').value = ''; loadGV(); }

function renderTable(list) {
    const tbody = document.getElementById('gvTable');
    const emptyMsg = document.getElementById('emptyMsg');
    if (!list.length) { tbody.innerHTML = ''; emptyMsg.style.display = 'block'; return; }
    emptyMsg.style.display = 'none';
    tbody.innerHTML = list.map(g => `
        <tr>
            <td><strong>${g.maGv}</strong></td>
            <td>${g.hoTen}</td>
            <td>${g.email || ''}</td>
            <td>${g.hocVi || ''}</td>
            <td>${g.khoa || ''}</td>
            <td>
                <button class="btn btn-warning" onclick="openEditModal('${g.id}')">Sửa</button>
                <button class="btn btn-danger" onclick="deleteGV('${g.id}', '${g.hoTen}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

async function addGV() {
    const data = {
        maGv: document.getElementById('maGv').value.trim(),
        hoTen: document.getElementById('hoTen').value.trim(),
        email: document.getElementById('email').value.trim(),
        hocVi: document.getElementById('hocVi').value.trim(),
        khoa: document.getElementById('khoa').value.trim()
    };
    if (!data.maGv || !data.hoTen) { alert('Vui lòng nhập Mã GV và Họ tên!'); return; }
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Thêm thất bại');
        alert('Thêm thành công!');
        resetAddForm(); loadGV();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function resetAddForm() {
    ['maGv', 'hoTen', 'email', 'hocVi', 'khoa'].forEach(id => document.getElementById(id).value = '');
}

async function openEditModal(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Không tìm thấy');
        const g = await res.json();
        document.getElementById('editId').value = g.id;
        document.getElementById('editMaGv').value = g.maGv;
        document.getElementById('editHoTen').value = g.hoTen;
        document.getElementById('editEmail').value = g.email || '';
        document.getElementById('editHocVi').value = g.hocVi || '';
        document.getElementById('editKhoa').value = g.khoa || '';
        document.getElementById('editModal').classList.add('active');
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function closeEditModal() { document.getElementById('editModal').classList.remove('active'); }

async function updateGV() {
    const id = document.getElementById('editId').value;
    const data = {
        maGv: document.getElementById('editMaGv').value.trim(),
        hoTen: document.getElementById('editHoTen').value.trim(),
        email: document.getElementById('editEmail').value.trim(),
        hocVi: document.getElementById('editHocVi').value.trim(),
        khoa: document.getElementById('editKhoa').value.trim()
    };
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Cập nhật thất bại');
        alert('Cập nhật thành công!');
        closeEditModal(); loadGV();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

async function deleteGV(id, name) {
    if (!confirm(`Xóa giảng viên "${name}"?`)) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Xóa thất bại');
        alert('Đã xóa!'); loadGV();
    } catch (err) { alert('Lỗi: ' + err.message); }
}