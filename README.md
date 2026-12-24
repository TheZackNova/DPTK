# DPTK: Đấu Phá Thương Khung (bản Việt), script và worldbook tải từ xa

Kho này chứa phần nặng của thẻ SillyTavern **Đấu Phá Thương Khung remake** bản Việt. Thẻ nhẹ chỉ giữ bộ tải; script và worldbook lấy từ đây qua jsDelivr.

## Cách dùng

1. Nhập `Dau-Pha-Thuong-Khung-remote.png` vào SillyTavern. Cần Tavern Helper.
2. Mở chat mới, bấm **Tải và cài worldbook**. Cài xong bảng khai cục tự mở.
3. Mỗi lần tải lại trang vẫn cần mạng tới jsDelivr để lấy script.

## Cập nhật

Bản vá cùng đại phiên bản được nhận sau khi tải lại trang, không cần nhập lại thẻ. Trình duyệt dùng phiên bản đã nhớ và hỏi bản mới ở nền, nên có thể phải tải lại trang hai lần.

Worldbook có bản mới thì chat mới hiện nút **Cập nhật worldbook**. Đang chơi dở thì bấm nút script **Worldbook Đấu Phá**. Mục bạn tự sửa hoặc tự thêm được giữ nguyên.

## Nội dung

- `dist/*.js`: thân script.
- `dist/book/`: worldbook chia phần, nén gzip, kèm `manifest.json`.
- `channels.json`: phiên bản mới nhất của từng đại phiên bản, kèm mã commit chứa nó.
- `book-history.json`: mã băm các nội dung đã phát hành, dùng để nhận ra mục người chơi đã sửa.

Mỗi bản phát hành được ghim theo mã commit, nên không viết lại lịch sử nhánh `main`. Thẻ gốc thuộc về tác giả gốc, đây là bản dịch tiếng Việt kèm phần điều khiển chuyển màn.
