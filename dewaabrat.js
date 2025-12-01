        document.addEventListener('DOMContentLoaded', function() {
            const memeText = document.getElementById('meme-text');
            const createBtn = document.getElementById('create-btn');
            const downloadBtn = document.getElementById('download-btn');
            const memeImage = document.getElementById('meme-image');
            const placeholder = document.getElementById('placeholder');
            const loading = document.getElementById('loading');
            const imageContainer = document.getElementById('image-container');
            const resultContainer = document.getElementById('result-container');
            const exampleItems = document.querySelectorAll('.example-item');
            const notification = document.getElementById('notification');
            
            const apiBaseUrl = 'https://api.ootaizumi.web.id/generator/brat?text=';
            
            // Event listener untuk contoh teks
            exampleItems.forEach(item => {
                item.addEventListener('click', function() {
                    const text = this.getAttribute('data-text');
                    memeText.value = text;
                    createBrat();
                });
            });
            
            // Event listener untuk create button
            createBtn.addEventListener('click', createBrat);
            
            // Event listener untuk download button
            downloadBtn.addEventListener('click', downloadImage);
            
            // Fungsi untuk menampilkan notifikasi
            function showNotification(message, type = 'success') {
                notification.textContent = message;
                notification.style.backgroundColor = type === 'success' ? '#2ecc71' : '#e74c3c';
                notification.style.display = 'block';
                
                setTimeout(() => {
                    notification.style.display = 'none';
                }, 3000);
            }
            
            // Fungsi utama untuk create brat
            function createBrat() {
                const text = memeText.value.trim();
                
                if (!text) {
                    showNotification('Masukkan teks terlebih dahulu!', 'error');
                    return;
                }
                
                // Encode teks untuk URL
                const encodedText = encodeURIComponent(text);
                const apiUrl = `${apiBaseUrl}${encodedText}`;
                
                // Update tampilan
                placeholder.style.display = 'none';
                loading.style.display = 'block';
                memeImage.style.display = 'none';
                resultContainer.style.display = 'none';
                
                // Set source gambar
                memeImage.src = apiUrl;
                
                // Event listener ketika gambar berhasil dimuat
                memeImage.onload = function() {
                    loading.style.display = 'none';
                    memeImage.style.display = 'block';
                    resultContainer.style.display = 'flex';
                    showNotification('Brat berhasil dibuat!');
                    
                    // Tambahkan efek visual
                    imageContainer.style.borderColor = '#2ecc71';
                    imageContainer.style.boxShadow = '0 10px 30px rgba(46, 204, 113, 0.3)';
                };
                
                // Event listener jika gambar gagal dimuat
                memeImage.onerror = function() {
                    loading.style.display = 'none';
                    placeholder.style.display = 'flex';
                    showNotification('Gagal membuat brat. Coba lagi dengan teks yang berbeda.', 'error');
                };
            }
            
            // Fungsi untuk download gambar
            function downloadImage() {
                if (!memeImage.src || memeImage.src.includes('data:')) {
                    showNotification('Buat brat terlebih dahulu!', 'error');
                    return;
                }
                
                const text = memeText.value.trim() || 'brat-generator';
                const filename = `brat-${text.substring(0, 20).replace(/\s+/g, '-')}.png`;
                
                // Buat elemen link sementara untuk download
                const link = document.createElement('a');
                link.href = memeImage.src;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                showNotification('Brat berhasil didownload!');
            }
            
            // Create brat saat halaman pertama kali dimuat
            createBrat();
            
            // Tambahkan event listener untuk Enter key
            memeText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && e.ctrlKey) {
                    createBrat();
                }
            });
        });