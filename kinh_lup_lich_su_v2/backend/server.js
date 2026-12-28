const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "12mb" }));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const HISTORY_RULE = "Chỉ xử lý nội dung liên quan đến môn Lịch sử. Nếu ảnh không liên quan đến lịch sử, chỉ trả lời: Tôi Là Kính Lúp Lịch Sử, Câu Hỏi Của Bạn Không Liên Quan Đến Lịch Sử Nên Tôi Không Thể Hỗ Trợ. Nếu là lịch sử, không chào hỏi, trả lời bằng tiếng Việt dễ hiểu.";
const tasks = {
  read: "Đọc chính xác, rõ ràng nội dung chữ tiếng Việt trong ảnh trang sách.",
  hint: "Tìm câu hỏi trong ảnh và đưa ra gợi ý ngắn 1-3 câu, không nói thẳng đáp án cuối cùng.",
  summary: "Tóm tắt sự kiện lịch sử hoặc trận đánh liên quan đến hình ảnh, không chỉ mô tả bức ảnh."
};

app.get("/health", (_req, res) => res.json({ ok: true, service: "Kinh Lup Lich Su AI" }));

app.post("/api/analyze", async (req, res) => {
  try {
    if (!API_KEY) return res.status(503).json({ error: "Máy chủ chưa cấu hình GEMINI_API_KEY." });
    const { imageBase64, mode } = req.body || {};
    if (!imageBase64 || typeof imageBase64 !== "string") return res.status(400).json({ error: "Thiếu ảnh gửi lên." });
    if (!tasks[mode]) return res.status(400).json({ error: "Chế độ học không hợp lệ." });
    if (imageBase64.length > 10_000_000) return res.status(413).json({ error: "Ảnh quá lớn. Hãy chọn ảnh nhỏ hơn." });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: HISTORY_RULE + " Nhiệm vụ: " + tasks[mode] }] },
        contents: [{ role: "user", parts: [
          { text: tasks[mode] },
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } }
        ] }],
        generationConfig: { temperature: 0.3 }
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data?.error?.message || `Gemini API trả về HTTP ${response.status}`;
      return res.status(response.status === 429 ? 429 : 502).json({ error: message });
    }
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    if (!text) return res.status(502).json({ error: "Gemini không trả về nội dung. Hãy thử lại." });
    res.json({ text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Lỗi máy chủ khi xử lý ảnh." });
  }
});

app.listen(PORT, () => console.log(`Kinh Lup backend listening on ${PORT}`));
