# QrLove — Trang tỏ tình quét bằng mã QR

Người ấy quét QR → mở trang → đếm ngược 3 giây → từng câu chữ hiện lên giữa màn hình rồi mờ đi nhường chỗ cho câu sau → câu tỏ tình cuối cùng bung hiệu ứng tim.

## Các file

| File | Việc của nó |
|------|-------------|
| `config.js` | **Chỉ cần sửa file này.** Toàn bộ lời tỏ tình, thời gian, nhạc nền. |
| `index.html` | Khung trang. |
| `style.css` | Giao diện, hiệu ứng. |
| `script.js` | Điều khiển đếm ngược và chạy chữ. |

## 1. Soạn nội dung

Mở `config.js`, sửa phần `cacCau`:

```js
cacCau: [
  { chu: 'Này...',                    cho: 1400 },
  { chu: 'Anh có điều muốn nói...',   cho: 2200 },
  { chu: '',                          cho: 900  },   // câu rỗng = một khoảng lặng
],

cauCuoi: 'Em làm người yêu anh nhé?',
chuKy:   '— Anh',
```

- `chu` là nội dung câu, `cho` là số mili-giây câu đó nằm trên màn hình trước khi mờ đi (1000 = 1 giây).
- Câu càng dài thì `cho` càng lớn, để người ta kịp đọc. Câu ~10 chữ nên để khoảng 2500.
- Thêm bao nhiêu câu cũng được, không giới hạn.
- Muốn có nhạc: bỏ file `.mp3` vào thư mục này rồi ghi tên file vào `nhacNen: 'ten-file.mp3'`.
- Đổi hình bay ở nền: sửa `hinhBay`, ví dụ `['🎀', '🦀', '💗']`. Các hình được chia đều nên hình nào cũng chắc chắn xuất hiện.
- Muốn dùng ảnh riêng thay emoji: bỏ file ảnh vào thư mục này rồi ghi tên file vào cùng danh sách `hinhBay`, ví dụ `['no-hong.png', '🦀']`. Nhớ dùng ảnh bạn có quyền dùng — trang này sẽ công khai trên mạng.

### Về font chữ

Trang dùng **Gabriela**. Font này không có 20 chữ có dấu tiếng Việt (`ế ộ ờ ậ ắ ...`), nên những chữ đó được vá bằng **EB Garamond** — font giống Gabriela nhất trong số các font serif có đủ tiếng Việt. Nhìn kỹ vẫn thấy hơi lệch ở mấy chữ đó.

Muốn chữ đều tuyệt đối thì đổi ở [style.css](style.css) dòng `--font-chinh` và `--font-diu` sang `'EB Garamond', Georgia, serif`, và sửa link font trong [index.html](index.html) cho khớp.

## 2. Xem thử trên máy

```bash
python3 -m http.server 8080
```

Rồi mở `http://localhost:8080`. Bấm Ctrl+C ở terminal để tắt.

> Đừng mở trực tiếp file `index.html` bằng cách nhấp đôi — một số trình duyệt sẽ chặn CSS/JS và trang hiện ra trắng trơn.

## 3. Đưa lên mạng bằng GitHub Pages

Cần có link công khai thì điện thoại người khác mới quét QR vào được.

**Bước 1.** Tạo repo mới trên [github.com/new](https://github.com/new), đặt tên `qrlove`, chọn **Public**, không tick thêm gì cả.

**Bước 2.** Chạy trong thư mục này (thay `TEN_GITHUB` bằng tên tài khoản của bạn):

```bash
git init && git add . && git commit -m "Trang to tinh" && git branch -M main && git remote add origin https://github.com/TEN_GITHUB/qrlove.git && git push -u origin main
```

**Bước 3.** Vào repo trên GitHub → tab **Settings** → mục **Pages** ở cột bên trái → phần *Build and deployment*, chọn Source = **Deploy from a branch**, Branch = **main**, thư mục = **/ (root)** → bấm **Save**.

**Bước 4.** Đợi 1–2 phút, link của bạn sẽ là:

```
https://TEN_GITHUB.github.io/qrlove/
```

Mở link đó trên điện thoại kiểm tra trước đã chạy đúng chưa.

Sau này sửa nội dung thì chỉ cần:

```bash
git add . && git commit -m "Sua noi dung" && git push
```

## 4. Tạo mã QR

Dán link ở bước 4 vào một trang tạo QR miễn phí bất kỳ, tải ảnh PNG về rồi in hoặc gửi.

Vài lưu ý để chắc ăn:

- **Tự quét thử trước** bằng điện thoại của bạn, và nhớ tắt WiFi để chắc chắn trang chạy được cả trên 4G.
- Nếu in ra giấy, để ảnh QR cỡ tối thiểu **3×3 cm** và chừa lề trắng quanh mã.
- Đừng in QR lên nền tối màu hoặc lên ảnh — camera dễ đọc không ra.
- In xong đừng gấp ngay chính giữa mã.

Chúc bạn may mắn 💗
