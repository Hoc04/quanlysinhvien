const API_URL = '/api/students';

// ==================== KHỞI ĐỘNG ====================
document.addEventListener('DOMContentLoaded', () => {
    loadStudents();

    // Nhấn Enter trong ô tìm kiếm → tìm luôn
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchStudents();
    });
});

// ==================== 1. LẤY DANH SÁCH ====================
async function loadStudents(keyword = '') {
    try {
        const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Không thể tải danh sách');
        const students = await res.json();
        console.log('Danh sách sinh viên:', students);
        renderTable(students);
    } catch (err) {
        alert('Lỗi: ' + err.message);
    }
}

// ==================== 2. TÌM KIẾM ====================
function searchStudents() {
    const keyword = document.getElementById('searchInput').value.trim();
    loadStudents(keyword);
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    loadStudents();
}

// ==================== 3. HIỂN THỊ BẢNG ====================
function formatDate(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function renderTable(students) {
    const tbody = document.getElementById('studentTable');
    const emptyMsg = document.getElementById('emptyMsg');

    if (!students || students.length === 0) {
        tbody.innerHTML = '';
        emptyMsg.style.display = 'block';
        return;
    }

    emptyMsg.style.display = 'none';
    tbody.innerHTML = students.map(s => `
        <tr>
            <td><strong>${s.studentCode}</strong></td>
            <td>${s.fullName}</td>
            <td>${formatDate(s.dateOfBirth)}</td>
            <td>${s.gender || ''}</td>
            <td>${s.email}</td>
            <td>${s.phone || ''}</td>
            <td>${s.className || ''}</td>
            <td>
                <button class="btn btn-warning" onclick="openEditModal('${s.id}')">Sửa</button>
                <button class="btn btn-danger" onclick="deleteStudent('${s.id}', '${s.fullName}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

// ==================== 4. THÊM SINH VIÊN ====================
async function addStudent() {
    const student = {
        fullName: document.getElementById('fullName').value.trim(),
        dateOfBirth: document.getElementById('dateOfBirth').value,
        gender: document.getElementById('gender').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim(),
        className: document.getElementById('className').value.trim()
    };

    // Validate đầy đủ Tên, Ngày sinh, Giới tính, SĐT, Email, Lớp
    if (!student.fullName || !student.dateOfBirth || !student.gender || !student.phone || !student.email || !student.className) {
        alert('Vui lòng nhập đầy đủ Họ tên, Ngày sinh, Giới tính, SĐT, Email và Lớp!');
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student)
        });

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Thêm thất bại');
        }

        const created = await res.json();
        alert(`Thêm sinh viên thành công! Mã SV tự động: ${created.studentCode}`);
        resetAddForm();
        loadStudents();
    } catch (err) {
        alert('Lỗi: ' + err.message);
    }
}

function resetAddForm() {
    document.getElementById('fullName').value = '';
    document.getElementById('dateOfBirth').value = '';
    document.getElementById('gender').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('email').value = '';
    document.getElementById('className').value = '';
}

// ==================== 5. MỞ MODAL SỬA ====================
async function openEditModal(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Không tìm thấy sinh viên');

        const s = await res.json();
        document.getElementById('editId').value = s.id;
        document.getElementById('editStudentCode').value = s.studentCode;
        document.getElementById('editFullName').value = s.fullName;
        document.getElementById('editDateOfBirth').value = s.dateOfBirth || '';
        document.getElementById('editGender').value = s.gender || '';
        document.getElementById('editEmail').value = s.email;
        document.getElementById('editPhone').value = s.phone || '';
        document.getElementById('editClassName').value = s.className || '';
        document.getElementById('editModal').classList.add('active');
    } catch (err) {
        alert('Lỗi: ' + err.message);
    }
}

function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
}

// ==================== 6. CẬP NHẬT SINH VIÊN ====================
async function updateStudent() {
    const id = document.getElementById('editId').value;
    const student = {
        studentCode: document.getElementById('editStudentCode').value.trim(),
        fullName: document.getElementById('editFullName').value.trim(),
        dateOfBirth: document.getElementById('editDateOfBirth').value,
        gender: document.getElementById('editGender').value.trim(),
        email: document.getElementById('editEmail').value.trim(),
        phone: document.getElementById('editPhone').value.trim(),
        className: document.getElementById('editClassName').value.trim()
    };

    if (!student.fullName || !student.dateOfBirth || !student.gender || !student.phone || !student.email || !student.className) {
        alert('Vui lòng nhập đầy đủ Họ tên, Ngày sinh, Giới tính, SĐT, Email và Lớp!');
        return;
    }

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student)
        });

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Cập nhật thất bại');
        }

        alert('Cập nhật thành công!');
        closeEditModal();
        loadStudents();
    } catch (err) {
        alert('Lỗi: ' + err.message);
    }
}

// ==================== 7. XÓA SINH VIÊN ====================
async function deleteStudent(id, name) {
    if (!confirm(`Bạn có chắc muốn xóa sinh viên "${name}"?`)) return;

    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Xóa thất bại');

        alert('Đã xóa thành công!');
        loadStudents();
    } catch (err) {
        alert('Lỗi: ' + err.message);
    }
}