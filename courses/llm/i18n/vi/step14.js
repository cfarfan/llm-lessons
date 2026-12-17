// Tiếng Việt: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Phỏng vấn: \"ChatGPT được tạo ra như thế nào?\"",
    "summary": "Người phỏng vấn hỏi cách tạo ra một mô hình chat; bạn trả lời theo bảy giai đoạn, từ văn bản web đến token trên màn hình, kèm một cái bẫy quen thuộc ở mỗi giai đoạn.",
    "nodes": {
      "int": {
        "label": "Người phỏng vấn",
        "sub": "đặt câu hỏi"
      },
      "data": {
        "label": "Dữ liệu web",
        "sub": "thu thập và lọc sạch"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "loss token tiếp"
      },
      "sft": {
        "label": "Chat SFT",
        "sub": "chat template"
      },
      "pref": {
        "label": "Ưu tiên",
        "sub": "RLHF hoặc DPO"
      },
      "rl": {
        "label": "RL suy luận",
        "sub": "kiểm tra đáp án"
      },
      "eval": {
        "label": "Đánh giá",
        "sub": "bài thi và bình chọn"
      },
      "serve": {
        "label": "Phục vụ",
        "sub": "từng token một"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Trả lời theo từng giai đoạn",
        "text": [
          "Người phỏng vấn muốn nghe toàn bộ câu chuyện, từ văn bản thô đến câu trả lời trên màn hình. Đừng mở đầu bằng toán attention.",
          "Hãy đưa ra <b>câu trả lời theo giai đoạn</b>: nêu tên cả bảy giai đoạn trước, rồi đi qua từng giai đoạn với một con số và một cái bẫy. Điều đó cho thấy bạn nắm trọn hệ thống."
        ],
        "metrics": [
          {
            "label": "Số giai đoạn",
            "value": "7"
          },
          {
            "label": "Mỗi giai đoạn",
            "value": "1 số, 1 cái bẫy"
          }
        ],
        "callout": "Hãy trình bày cách ChatGPT được xây dựng."
      },
      {
        "title": "1–2. Dữ liệu và pre-training",
        "text": [
          "Thu thập web, lọc và loại trùng (Llama 3 dùng ~15 nghìn tỷ token), rồi huấn luyện trên hàng nghìn GPU trong nhiều tuần để đoán token tiếp theo.",
          "Kết quả là một <b>base model</b>. Bẫy: nó chưa phải chatbot; nó chỉ viết tiếp văn bản."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "≈ 15 nghìn tỷ"
          },
          {
            "label": "Tài nguyên tính",
            "value": "hàng nghìn GPU"
          }
        ],
        "flows": [
          "15 nghìn tỷ token"
        ],
        "callout": "Bẫy: base model chỉ viết tiếp văn bản, không trả lời."
      },
      {
        "title": "3. Dạy định dạng hội thoại",
        "text": [
          "Bọc các cuộc hội thoại do người viết và dữ liệu tổng hợp vào chat template rồi fine-tune, chỉ chấm điểm các token của assistant. Đó là <b>supervised fine-tuning</b> (SFT).",
          "Bẫy: huấn luyện quá mạnh trên dữ liệu hẹp sẽ làm model quên kỹ năng chung."
        ],
        "metrics": [
          {
            "label": "Tính loss trên",
            "value": "token trả lời"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Bẫy: dữ liệu hẹp → quên thảm khốc."
      },
      {
        "title": "4. Học thứ con người thích",
        "text": [
          "Người gán nhãn như Ben xếp hạng các cặp câu trả lời; RLHF (reward model + RL) hoặc DPO đẩy model về phía câu được ưa thích. Đây là <b>tinh chỉnh theo ưu tiên (preference tuning)</b>.",
          "Bẫy: model học cả thiên lệch của người chấm, chẳng hạn thói đồng tình với người dùng."
        ],
        "metrics": [
          {
            "label": "Được chọn",
            "value": "0,8"
          },
          {
            "label": "Bị loại",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 so với 0,3"
        ],
        "callout": "Bẫy: thưởng sự đồng tình → nịnh hót."
      },
      {
        "title": "5. Thưởng suy luận kiểm chứng được",
        "text": [
          "Với toán và lập trình, lấy mẫu 8 câu trả lời, kiểm tra câu nào đúng rồi thưởng những câu vượt trung bình (GRPO). Đó là <b>RL suy luận</b>; model học cách nghĩ trước khi đáp.",
          "Bẫy: suy nghĩ tốn token và thời gian, còn câu hỏi dễ chẳng được lợi gì."
        ],
        "metrics": [
          {
            "label": "Số mẫu",
            "value": "8"
          },
          {
            "label": "Đúng",
            "value": "3"
          }
        ],
        "flows": [
          "3 / 8 đúng"
        ],
        "callout": "Bẫy: nghĩ dài cho câu dễ chỉ tốn tiền."
      },
      {
        "title": "6. Đo lường một cách trung thực",
        "text": [
          "Chạy benchmark trên các câu hỏi chưa từng thấy và dùng <b>phiếu so sánh cặp</b> ẩn danh (arena) để xem người dùng chấm thế nào.",
          "Bẫy: đề thi rò rỉ làm phồng điểm số, như 90% trên bộ công khai so với 60% trên bản viết lại mới."
        ],
        "metrics": [
          {
            "label": "Tập rò rỉ",
            "value": "90%"
          },
          {
            "label": "Tập mới",
            "value": "60%"
          }
        ],
        "flows": [
          "kiểm thử"
        ],
        "callout": "Bẫy: nhiễm dữ liệu: 90% rò rỉ vs 60% mới."
      },
      {
        "title": "7. Phục vụ từng token một",
        "text": [
          "Mỗi câu trả lời: tokenize, chạy 32 lớp, chấm 32.000 token, chọn một, nối vào, lặp lại. Đây là <b>inference</b>, và mỗi token đều đọc toàn bộ trọng số.",
          "Bẫy: bộ nhớ, chứ không phải phép tính, quyết định tốc độ (~4,2 ms mỗi token cho 14 GB trên một H100); batching, lượng tử hóa và model nháp sẽ giúp ích."
        ],
        "takeaway": "Dữ liệu → pre-train → SFT → ưu tiên → RL suy luận → đánh giá → phục vụ, mỗi khâu một cái bẫy.",
        "metrics": [
          {
            "label": "Mỗi token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Giai đoạn",
            "value": "7 / 7"
          }
        ],
        "flows": [
          "triển khai"
        ],
        "callout": "Bẫy: decode bị nghẽn bộ nhớ, không phải nghẽn tính toán."
      }
    ],
    "quiz": [
      {
        "q": "Người phỏng vấn hỏi: \"Sau pre-training, vì sao không thể đem model ra làm chatbot ngay?\"",
        "options": [
          "Nó chưa thấy đủ token",
          "Nó chỉ viết tiếp văn bản; nó vẫn cần học định dạng hội thoại và thế nào là câu trả lời tốt",
          "Nó không chạy được trên GPU trước khi lượng tử hóa",
          "Nó chưa có bộ từ vựng"
        ],
        "why": "Pre-training mang lại kiến thức và độ trôi chảy. SFT dạy định dạng luân phiên lượt nói, còn tinh chỉnh ưu tiên dạy kiểu câu trả lời con người mong muốn."
      },
      {
        "q": "Người dùng báo rằng model hay bỏ đáp án đúng khi họ phản biện. Bạn nên kiểm tra giai đoạn nào trước tiên?",
        "options": [
          "Làm sạch dữ liệu web",
          "Tinh chỉnh theo ưu tiên (preference tuning)",
          "Lượng tử hóa",
          "Tokenization"
        ],
        "why": "Thói nịnh hót đến từ việc thưởng thứ người chấm thích; sự đồng tình hay thắng, nên phần thưởng và dữ liệu ưu tiên là nơi đầu tiên cần sửa."
      }
    ]
  }
});
