const API_URL = '/api/lop';

document.addEventListener('DOMContentLoaded', () => {
    loadLop();
    document.getElementById('searchInput').addEventListener('keypress', e => {
        if (e.key === 'Enter') searchLop();
    });
});

async function loadLop(keyword = '') {
    try {
        const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Không tải được danh sách');
        renderTable(await res.json());
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function searchLop() {
    loadLop(document.getElementById('searchInput').value.trim());
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    loadLop();
}

function renderTable(list) {
    const tbody = document.getElementById('lopTable');
    const emptyMsg = document.getElementById('emptyMsg');
    if (!list.length) {
        tbody.innerHTML = '';
        emptyMsg.style.display = 'block';
        return;
    }
    emptyMsg.style.display = 'none';
    tbody.innerHTML = list.map(l => `
        <tr>
            <td><strong>${l.maLop}</strong></td>
            <td>${l.tenLop}</td>
            <td>${l.khoaHoc || ''}</td>
            <td>${l.ghiChu || ''}</td>
            <td>${l.ngayTao ? new Date(l.ngayTao).toLocaleDateString('vi-VN') : ''}</td>
            <td>
                <button class="btn btn-warning" onclick="openEditModal('${l.id}')">Sửa</button>
                <button class="btn btn-danger" onclick="deleteLop('${l.id}', '${l.tenLop}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

async function addLop() {
    const lop = {
        maLop: document.getElementById('maLop').value.trim(),
        tenLop: document.getElementById('tenLop').value.trim(),
        khoaHoc: document.getElementById('khoaHoc').value.trim(),
        ghiChu: document.getElementById('ghiChu').value.trim()
    };
    if (!lop.maLop || !lop.tenLop) {
        alert('Vui lòng nhập Mã lớp và Tên lớp!');
        return;
    }
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lop)
        });
        if (!res.ok) throw new Error('Thêm thất bại (có thể trùng mã lớp)');
        alert('Thêm lớp thành công!');
        resetAddForm();
        loadLop();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function resetAddForm() {
    ['maLop', 'tenLop', 'khoaHoc', 'ghiChu'].forEach(id =>
        document.getElementById(id).value = '');
}

async function openEditModal(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Không tìm thấy');
        const l = await res.json();
        document.getElementById('editId').value = l.id;
        document.getElementById('editMaLop').value = l.maLop;
        document.getElementById('editTenLop').value = l.tenLop;
        document.getElementById('editKhoaHoc').value = l.khoaHoc || '';
        document.getElementById('editGhiChu').value = l.ghiChu || '';
        document.getElementById('editModal').classList.add('active');
    } catch (err) { alert('Lỗi: ' + err.message); }
}

function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
}

async function updateLop() {
    const id = document.getElementById('editId').value;
    const lop = {
        maLop: document.getElementById('editMaLop').value.trim(),
        tenLop: document.getElementById('editTenLop').value.trim(),
        khoaHoc: document.getElementById('editKhoaHoc').value.trim(),
        ghiChu: document.getElementById('editGhiChu').value.trim()
    };
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lop)
        });
        if (!res.ok) throw new Error('Cập nhật thất bại');
        alert('Cập nhật thành công!');
        closeEditModal();
        loadLop();
    } catch (err) { alert('Lỗi: ' + err.message); }
}

async function deleteLop(id, name) {
    if (!confirm(`Xóa lớp "${name}"?`)) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Xóa thất bại');
        alert('Đã xóa!');
        loadLop();
    } catch (err) { alert('Lỗi: ' + err.message); }
}