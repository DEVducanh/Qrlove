/* ============================================================
   ĐÂY LÀ FILE DUY NHẤT BẠN CẦN SỬA.
   Soạn lời tỏ tình của bạn ở phần "cacCau" bên dưới.
   ============================================================ */

window.CAU_HINH = {

  /* Tiêu đề hiện trên tab trình duyệt */
  tieuDe: 'Có điều này muốn nói với em...',

  /* Câu nhắc nhỏ hiện lúc đang đếm ngược */
  loiNhac: 'Hít một hơi thật sâu nha...',

  /* Đếm ngược bao nhiêu giây trước khi chạy chữ */
  demNguoc: 3,

  /* ------------------------------------------------------------
     CÁC CÂU SẼ HIỆN LẦN LƯỢT
     Mỗi lúc chỉ một câu nằm giữa màn hình. Hết thời gian thì câu đó
     mờ đi và biến mất, câu tiếp theo hiện lên thay chỗ.

     - chu : nội dung câu (để '' nếu muốn một khoảng lặng, màn hình trống)
     - cho : câu này nằm trên màn hình bao lâu, tính bằng mili-giây
             (1000 = 1 giây). Câu dài thì để số lớn hơn cho kịp đọc.

     Thêm / xoá / sửa thoải mái, bao nhiêu câu cũng được.
  ------------------------------------------------------------ */
  cacCau: [
    { chu: 'Hello đồ ngang như cua!', cho: 2400 },

    { chu: 'Có thể anh hơi khô khan không giỏi nghĩ ra lời ngọt ngào như bao người', cho: 4500 },

    { chu: 'Thật ra mới nói chuyện với em có vài ngày thôi, nên anh không dám nói là anh hiểu hết về em.', cho: 6000 },

    { chu: 'Nhưng không hiểu sao trong mấy ngày ngắn ngủi đó, anh lại biết được khá nhiều chuyện em đã từng trải qua', cho: 6000 },

    { chu: 'rồi cả những lúc em đáng yêu, hơi trẻ con, hay những lúc em nói chuyện rất cute mà chính em có khi cũng chẳng nhận ra', cho: 7300 },

    { chu: 'Anh biết xung quanh em chắc chắn không thiếu người quan tâm', cho: 3600 },

    { chu: 'và anh cũng không nghĩ mình cần phải chứng minh rằng anh hơn ai', cho: 4100 },

    { chu: 'Anh không để ý đến em chỉ vì thấy em xinh rồi thích nhất thời.', cho: 4300 },

    { chu: 'Anh mong em cứ từ từ quan sát anh, xem cách anh đối xử với em.', cho: 4500 },

    { chu: 'Cách anh giữ lời và cách anh ở bên em như thế nào.', cho: 3800 },

    { chu: 'Anh cũng ko biết sau này mình sẽ đi đến đâu, nhưng ít nhất hiện tại anh rất vui vì đã có cơ hội biết đến em.', cho: 7300 },

    { chu: 'điều anh mong nhất lúc này chắc là …', cho: 2800 },

    { chu: '', cho: 1200 },

    { chu: 'giữa rất nhiều người muốn nói chuyện với em,', cho: 3100 },
  ],

  /* Câu cuối cùng — sẽ hiện thật to và bung hiệu ứng tim */
  cauCuoi: 'anh có thể trở thành một trong những người mà mỗi ngày em cũng hơi hơi mong được nói chuyện cùng .',

  /* Dòng chữ ký nhỏ hiện sau cùng (để '' nếu không muốn) */
  chuKy: '',

  /* Hiện hình bay lơ lửng ở nền */
  timBay: true,

  /* ------------------------------------------------------------
     NHỮNG HÌNH BAY Ở NỀN
     Thêm / xoá / đổi thứ tự thoải mái, hình nào cũng được.
     🎀 là cái nơ đặc trưng kiểu Hello Kitty, 🐱 là mèo.

     Muốn dùng ảnh riêng thì bỏ file ảnh vào cùng thư mục này rồi ghi
     tên file vào đây, ví dụ: ['no-hong.png', '🎀', '💗'].
     Chấp nhận .png .jpg .gif .webp .svg — nhớ dùng ảnh bạn có quyền dùng.
  ------------------------------------------------------------ */
  hinhBay: ['🎀', '💗', '🐱', '🦀', '🌸', '💕', '🍓'],

  /* Cho phép bấm "Xem lại" ở cuối */
  chonXemLai: true,

  /* Nhạc nền: bỏ file .mp3 vào cùng thư mục rồi ghi tên file vào đây,
     ví dụ 'nhac.mp3'. Để '' nếu không dùng nhạc.
     (Điện thoại thường chặn tự phát nhạc, nên sẽ có nút loa để bật.) */
  nhacNen: '',
};
