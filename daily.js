/* =========================================================
   BIỂN ĐẸP HÔM NAY – mỗi ngày 1 bài, mới nhất để TRÊN CÙNG
   Tác vụ hẹn giờ 7h sáng tự thêm bài vào đây rồi đưa lên web.
   Mỗi bài: { d: ngày "YYYY-MM-DD", bien: "35B-268.86", mo: câu mở đầu,
              ten: tên ý nghĩa, noi: đoạn giải nghĩa, tho: "câu 1 / câu 2" }
   Giá lấy tự động từ data.js (đổi giá ở /admin là bài cũ cũng đúng giá).
   ========================================================= */
var DAILY = [
  { d: "2026-12-03", bien: "35A-777.77", mo: "Thứ Năm đầu tháng 12, mời anh chị ghé ngắm một chiếc ngũ quý vững như bàn thạch!", ten: "Ngũ thất vững bền", noi: "Đuôi 777.77 là ngũ quý 7, năm số thất xếp thẳng một hàng, tổng 3 nút, hợp mệnh Hỏa. Số 7 gợi sự vững chắc, an toàn, hàm ý mong mỗi chuyến đi đều bình an, công việc chắc chân, bền bỉ.", tho: "Năm con bảy đứng thẳng hàng / Đường xa vững bánh, bình an mỗi ngày" },
  { d: "2026-12-02", bien: "35A-666.66", mo: "Giữa tuần thứ Tư, mời anh chị chiêm ngưỡng một chiếc biển ngũ quý hiếm gặp!", ten: "Ngũ lộc viên mãn", noi: "Đuôi 666.66 là ngũ quý 6, năm con lộc nối liền một dải, tổng 8 nút, hợp mệnh Thủy. Số 6 đọc là \"lộc\", hàm ý mong mọi việc suôn sẻ, tài lộc dồi dào, thuận buồm xuôi gió.", tho: "Năm con sáu xếp hàng ngay / Lộc đầy như nước, tháng ngày hanh thông" },
  { d: "2026-12-01", bien: "35AB-897.89", mo: "Thứ Ba mùng 1 tháng 12, mời anh chị đổi gió với một chiếc biển xe máy đi phố thật gọn!", ten: "Phát cửu trường tồn", noi: "Đuôi 897.89 có cặp 89 đứng hai đầu, kẹp số 7 ở giữa, đọc vui là \"phát cửu – thất – phát cửu\", tổng 9 nút, hợp mệnh Kim. Hàm ý mong làm ăn phát đạt, bền vững lâu dài, đi đâu cũng vững vàng an toàn.", tho: "Tám chín mở cửa, tám chín khép vòng / Đầu tháng thênh thang, đường xa thong dong" },
  { d: "2026-11-30", bien: "35A-983.83", mo: "Sáng thứ Hai, mở hàng tuần mới bằng một chiếc biển lặp kép thật đều tay!", ten: "Cửu phát tài trường cửu", noi: "Đuôi 983.83 có cặp 83 lặp lại hai lần, đứng sau số 9 trường cửu, tổng 9 nút, hợp mệnh Mộc. Hàm ý mong làm ăn hanh thông, tiền tài sung túc, bền lâu theo năm tháng.", tho: "Chín đứng mở đầu, tám ba đôi lặp / Tuần mới hanh thông, lộc về chan chứa" },
  { d: "2026-11-29", bien: "35A-968.69", mo: "Chủ nhật an nhàn, mời anh chị ngắm một chiếc biển gánh thật cân!", ten: "Cửu lộc trường cửu", noi: "Đuôi 968.69 có 96 và 69 soi gương hai đầu, số 8 đứng giữa, dân chơi gọi là biển gánh, 6 nút, hợp mệnh Kim. Hàm ý mong sự bền vững lâu dài, làm ăn thuận lợi, lộc đến đều đặn.", tho: "Chín sáu, sáu chín, tám giữa vững vàng / Lộc về đều đặn, mọi việc an khang" },
  { d: "2026-11-28", bien: "35B-268.86", mo: "Cuối tuần thong thả – ngắm biển đẹp đón lộc!", ten: "Phát lộc song hành", noi: "Đuôi 268.86 có 68 và 86 soi gương nhau, đọc là \"lộc phát – phát lộc\", tổng 8 nút, hợp mệnh Thủy. Ý nghĩa mong cho công việc hanh thông, tài lộc bền lâu.", tho: "Sáu tám đi trước, tám sáu theo sau / Lộc phát song hành, bền vững dài lâu" }
];
