// Tiếng Việt: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Tìm khái niệm bên trong model",
    "summary": "Một sparse autoencoder tách 4.096 số của một lớp thành các đặc trưng đọc hiểu được; một đặc trưng sáng lên với Cầu Cổng Vàng, và vặn nó lên khiến model chỉ nói về cây cầu đó.",
    "nodes": {
      "text": {
        "label": "Văn bản đầu vào",
        "sub": "\"sương mù phủ qua cây cầu\""
      },
      "act": {
        "label": "Kích hoạt lớp",
        "sub": "4.096 số mỗi token"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65.536 đặc trưng khả dĩ"
      },
      "feat": {
        "label": "Đặc trưng Golden Gate",
        "sub": "kích hoạt với cây cầu"
      },
      "out": {
        "label": "Phản hồi",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "lớp 16",
      "a-s": "tách",
      "s-f": "một đặc trưng",
      "f-a": "vặn lên",
      "a-o": "token tiếp"
    },
    "steps": [
      {
        "title": "Các con số bị trộn lẫn",
        "text": [
          "Bên trong model 7B, chẳng hạn ở lớp 16, mỗi token là một vector 4.096 số. Ta rất muốn đọc xem model đang \"nghĩ\" gì.",
          "Nhưng từng con số riêng lẻ không ứng với một khái niệm duy nhất: mỗi số phản ứng với nhiều thứ chẳng liên quan nhau. Giới nghiên cứu gọi đó là <b>đa nghĩa (polysemantic)</b>."
        ],
        "metrics": [
          {
            "label": "Số lượng số",
            "value": "4.096"
          },
          {
            "label": "Khái niệm / số",
            "value": "nhiều"
          }
        ],
        "flows": [
          "bridge"
        ]
      },
      {
        "title": "Tách vector thành các đặc trưng",
        "text": [
          "Một <b>sparse autoencoder</b> là mạng phụ nhỏ được huấn luyện để viết lại mỗi vector thành tổng của vài hướng từ một từ điển lớn, ở đây 65.536 hướng (minh họa; bản lớn nhất của Anthropic có 34 triệu), rồi dựng lại nó.",
          "\"Thưa\" (sparse) nghĩa là chỉ một nhúm, khoảng 50 ở đây (thực tế: vài trăm), được kích hoạt cho bất kỳ một token nào."
        ],
        "metrics": [
          {
            "label": "Từ điển",
            "value": "65.536"
          },
          {
            "label": "Bật mỗi token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 số"
        ]
      },
      {
        "title": "Một đặc trưng, một khái niệm",
        "text": [
          "Nhiều mục trong từ điển hóa ra ứng với đúng một thứ. Trong nghiên cứu năm 2024 của Anthropic trên Claude 3 Sonnet, một <b>đặc trưng (feature)</b> bật lên với Cầu Cổng Vàng: tên cầu, mô tả về nó, \"the red bridge in San Francisco\".",
          "Với \"The capital of France is\" nó giữ ở 0 (số minh họa)."
        ],
        "takeaway": "Đặc trưng biến 4.096 con số rối rắm thành những khái niệm gọi tên được.",
        "subs": {
          "feat": "văn bản cầu: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Văn bản về cầu",
            "value": "0,9"
          },
          {
            "label": "Văn bản khác",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Vặn nó lên và model thay đổi",
        "text": [
          "Giờ cộng hướng của đặc trưng đó trở lại vào kích hoạt, kẹp ở mức 10× giá trị cao nhất bình thường, trên mọi token. Đây là <b>điều hướng (steering)</b>.",
          "Khi bị hỏi \"Hình dạng vật lý của bạn là gì?\", model bị điều hướng đáp rằng nó là Cầu Cổng Vàng."
        ],
        "subs": {
          "text": "\"Hình dạng vật lý của bạn là gì?\"",
          "out": "\"Tôi là Cầu Cổng Vàng…\""
        },
        "metrics": [
          {
            "label": "Độ mạnh đặc trưng",
            "value": "× 10"
          }
        ],
        "flows": [
          "câu hỏi",
          "× 10",
          "nói về cầu"
        ]
      },
      {
        "title": "Vì sao cần nhìn vào bên trong",
        "text": [
          "Đọc đặc trưng cho thấy khái niệm nào đang bật, ví dụ những thứ gắn với lừa dối hay code không an toàn, còn điều hướng kiểm chứng xem chúng có gây ra hành vi không.",
          "Lĩnh vực này là <b>khả năng diễn giải (interpretability)</b>. Nó còn rất trẻ: các từ điển hiện nay mới giải thích được một phần điều model làm."
        ],
        "takeaway": "Đặc trưng giúp ta đọc các khái niệm trong model và kiểm chứng chúng bằng cách tăng hay giảm.",
        "metrics": [
          {
            "label": "Đọc",
            "value": "khái niệm nào"
          },
          {
            "label": "Điều hướng",
            "value": "kiểm nguyên nhân"
          }
        ],
        "flows": [
          "đọc",
          "đặt tên"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao các nhà nghiên cứu dùng sparse autoencoder thay vì đọc thẳng 4.096 con số?",
        "options": [
          "Các con số bị mã hóa",
          "Mỗi con số trộn nhiều khái niệm; autoencoder tìm các hướng mà mỗi hướng khớp một khái niệm",
          "Nó giúp model chạy nhanh hơn",
          "Nó bỏ qua nhu cầu huấn luyện"
        ],
        "why": "Từng nơ-ron đơn lẻ mang tính đa nghĩa. Viết lại vector thành vài đặc trưng trong từ điển cho ra các đơn vị mà mỗi đơn vị bật lên cho một khái niệm nhận diện được."
      },
      {
        "q": "Một đội tìm thấy đặc trưng \"tiếng Pháp\" rồi vặn nó lên. Họ kỳ vọng điều gì?",
        "options": [
          "Không gì cả: đặc trưng chỉ mô tả chứ không đổi hành vi",
          "Model trôi về phía viết tiếng Pháp hoặc nói về nước Pháp",
          "Model quên vĩnh viễn tiếng Anh"
        ],
        "why": "Cộng hướng của đặc trưng vào kích hoạt sẽ đẩy model về phía khái niệm đó khi đang điều hướng; bản thân trọng số không thay đổi."
      }
    ]
  },
  "images-as-patches": {
    "title": "Ảnh cũng trở thành token",
    "summary": "Ana gửi bức ảnh 224 × 224: nó biến thành 196 patch token để chính transformer đó đọc ngay cạnh câu hỏi của cô.",
    "nodes": {
      "photo": {
        "label": "Ảnh của Ana",
        "sub": "224 × 224 pixel",
        "tag": "ảnh"
      },
      "q": {
        "label": "Câu hỏi",
        "sub": "\"Đây là thành phố nào?\"",
        "tag": "văn bản"
      },
      "patches": {
        "label": "Các patch",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "một ViT, thường là CLIP"
      },
      "proj": {
        "label": "Projector",
        "sub": "→ 4.096 số mỗi patch"
      },
      "llm": {
        "label": "Model 7B",
        "sub": "vẫn là transformer đó"
      },
      "ans": {
        "label": "Trả lời",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "cắt 16 × 16",
      "pa-e": "196 patch",
      "q-l": "token văn bản"
    },
    "steps": [
      {
        "title": "Một bức ảnh và một câu hỏi",
        "text": [
          "Ana gửi ảnh một tòa tháp sắt cao rồi hỏi: \"Đây là thành phố nào?\" Model 7B chỉ đọc được các vector token dài 4.096 số.",
          "Model nhận được cả ảnh (hoặc âm thanh) lẫn văn bản gọi là <b>đa phương thức (multimodal)</b>. Bí quyết là làm cho ảnh trông giống token."
        ],
        "metrics": [
          {
            "label": "Ảnh",
            "value": "224 × 224 px"
          },
          {
            "label": "Model chỉ đọc",
            "value": "token"
          }
        ],
        "flows": [
          "Thành phố nào…"
        ]
      },
      {
        "title": "Cắt ảnh thành các ô vuông",
        "text": [
          "Cắt bức ảnh thành các ô vuông 16 × 16 pixel. 224 ÷ 16 = 14, nên bạn có lưới 14 × 14: 196 ô vuông.",
          "Mỗi ô vuông là một <b>patch</b>: 16 × 16 pixel × 3 màu = 768 số. Patch đóng vai trò giống từ trong văn bản."
        ],
        "metrics": [
          {
            "label": "Lưới",
            "value": "14 × 14"
          },
          {
            "label": "Số patch",
            "value": "196"
          },
          {
            "label": "Số mỗi patch",
            "value": "768"
          }
        ],
        "flows": [
          "196 patch"
        ]
      },
      {
        "title": "Biến mỗi patch thành một vector",
        "text": [
          "Một <b>vision encoder</b>, tức transformer cho ảnh (ViT), đọc cả 196 patch và cấp cho mỗi patch một vector hiểu về các ô xung quanh.",
          "Nó thường được huấn luyện bằng CLIP, ghép hàng triệu ảnh với chú thích, nên các vector đã mang sẵn ý nghĩa kiểu \"tháp sắt\"."
        ],
        "subs": {
          "patches": "196 vector patch"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Đưa về cùng kích thước với vector từ",
        "text": [
          "Một <b>projector</b> nhỏ ánh xạ mỗi vector patch sang 4.096 số, đúng bằng kích thước word embedding của model 7B.",
          "Trong mắt mô hình ngôn ngữ, 196 vector này giờ trông y như thêm 196 token nữa."
        ],
        "metrics": [
          {
            "label": "Token ảnh",
            "value": "196"
          },
          {
            "label": "Cỡ mỗi token",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vector",
          "196 × 4.096"
        ]
      },
      {
        "title": "Một chuỗi, một transformer",
        "text": [
          "196 token ảnh và các token văn bản của câu hỏi ghép thành <b>một chuỗi duy nhất</b>. Attention giúp \"thành phố\" nhìn sang các patch của tòa tháp, rồi model viết \" Paris\".",
          "Xem thêm về mô hình thị giác-ngôn ngữ: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">mô hình đa phương thức trong khóa FDE</a>."
        ],
        "takeaway": "Cắt, mã hóa, chiếu: ảnh trở thành các token mà chính transformer đó đọc được.",
        "metrics": [
          {
            "label": "Chuỗi",
            "value": "196 ảnh + chữ"
          },
          {
            "label": "Đáp án",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "ảnh",
          "chữ",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model cắt ảnh thành các patch 16 × 16. Một bức ảnh 336 × 336 thành bao nhiêu token ảnh?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 patch mỗi cạnh, và 21 × 21 = 441 token ảnh."
      },
      {
        "q": "Vì sao cần projector nằm giữa vision encoder và mô hình ngôn ngữ?",
        "options": [
          "Để nén bức ảnh thành một token duy nhất",
          "Để biến mỗi vector patch về đúng kích thước và không gian mà vector token của mô hình ngôn ngữ dùng",
          "Để dịch bức ảnh sang từ tiếng Anh"
        ],
        "why": "Mô hình ngôn ngữ chỉ nhận các vector có hình dạng giống embedding của nó (4.096 số ở đây); projector học phép ánh xạ đó."
      }
    ]
  }
});
