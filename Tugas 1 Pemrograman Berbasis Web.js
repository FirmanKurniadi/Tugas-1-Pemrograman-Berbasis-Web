   // Manipulasi DOM dan Interaksi
   document.addEventListener('DOMContentLoaded', function() {
       const form = document.getElementById('form-transaksi');
       const tabelBody = document.querySelector('#tabel-transaksi tbody');
       const totalSpan = document.getElementById('total-transaksi');
       const filterInput = document.getElementById('filter');
       const modal = document.getElementById('modal');
       const modalDetail = document.getElementById('modal-detail');
       const closeModal = document.querySelector('.close');
       let transaksiCount = 0;

       // Validasi Form dan Tambah Transaksi
       form.addEventListener('submit', function(e) {
           e.preventDefault();
           const nama = document.getElementById('nama').value.trim();
           const email = document.getElementById('email').value.trim();
           const bahanAjar = document.getElementById('bahan-ajar').value;
           const jumlah = document.getElementById('jumlah').value;

           // Validasi
           if (!nama || !email || !bahanAjar || !jumlah) {
               alert('Semua field harus diisi!'); // Alert box untuk feedback
               return;
           }
           if (!/\S+@\S+\.\S+/.test(email)) {
               alert('Email tidak valid!'); // Alert box
               return;
           }

           // Tambah ke tabel (manipulasi DOM)
           const row = tabelBody.insertRow();
           row.innerHTML = `
               <td>${nama}</td>
               <td>${email}</td>
               <td>${bahanAjar}</td>
               <td>${jumlah}</td>
               <td>Pending</td>
               <td><button class="detail-btn">Detail</button> <button class="delete-btn">Hapus</button></td>
           `;
           transaksiCount++;
           totalSpan.textContent = transaksiCount;
           form.reset();
           alert('Transaksi berhasil ditambahkan!'); // Alert box sukses
       });

       // Manipulasi Tabel: Hapus dan Detail (Modal)
       tabelBody.addEventListener('click', function(e) {
           if (e.target.classList.contains('delete-btn')) {
               e.target.closest('tr').remove();
               transaksiCount--;
               totalSpan.textContent = transaksiCount;
               alert('Transaksi dihapus!'); // Alert box
           } else if (e.target.classList.contains('detail-btn')) {
               const row = e.target.closest('tr');
               const cells = row.querySelectorAll('td');
               modalDetail.textContent = `Nama: ${cells[0].textContent}, Email: ${cells[1].textContent}, Bahan Ajar: ${cells[2].textContent}, Jumlah: ${cells[3].textContent}`;
               modal.style.display = 'block'; // Modal box
           }
       });

       // Tutup Modal
       closeModal.addEventListener('click', function() {
           modal.style.display = 'none';
       });

       // Filter Tabel
       filterInput.addEventListener('input', function() {
           const filter = filterInput.value.toLowerCase();
           const rows = tabelBody.querySelectorAll('tr');
           rows.forEach(row => {
               const status = row.cells[4].textContent.toLowerCase();
               row.style.display = status.includes(filter) ? '' : 'none';
           });
       });
   });
   