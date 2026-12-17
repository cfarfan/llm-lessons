// Tiếng Việt: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Token suy nghĩ là bộ nhớ làm việc",
    "summary": "Ana hỏi 17 × 24: đáp ngay một mạch thì model tính sai, viết ra từng bước thì nó ra 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "hỏi phép tính"
      },
      "model": {
        "label": "Mô hình chat",
        "sub": "32 lớp mỗi token"
      },
      "direct": {
        "label": "Đáp ngay",
        "sub": "không viết bước"
      },
      "pad": {
        "label": "Giấy nháp",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Đáp án cuối",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "đáp ngay",
      "m-p": "viết ra",
      "p-m": "đọc lại",
      "m-f": "trả lời"
    },
    "steps": [
      {
        "title": "Cùng lượng việc cho mọi token",
        "text": [
          "Ana hỏi mô hình chat: \"What is 17 × 24?\" Model tạo ra từng token một.",
          "Mỗi token chỉ có đúng một <b>lượt đi xuôi (forward pass)</b>: cùng 32 lớp, cùng lượng phép tính, bất kể đó là từ \"the\" hay phần khó của một phép toán."
        ],
        "metrics": [
          {
            "label": "Lớp mỗi token",
            "value": "32"
          },
          {
            "label": "Câu hỏi",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Đáp ngay một mạch dễ sai",
        "text": [
          "Bị yêu cầu đáp ngay, model phải làm trọn phép nhân trong các lượt đi xuôi của một hai token đầu tiên.",
          "<b>Ngân sách cố định</b> đó không đủ ở đây: nó viết 418, trông có vẻ đúng nhưng lại sai."
        ],
        "subs": {
          "direct": "418 (sai)"
        },
        "metrics": [
          {
            "label": "Đáp án",
            "value": "418"
          },
          {
            "label": "Đúng",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Thay vào đó, hãy viết các bước",
        "text": [
          "Giờ model viết nháp trước: \"17 × 20 = 340\". Phần lập luận viết ra này là một <b>chuỗi suy nghĩ (chain of thought)</b>.",
          "Mỗi bước đủ nhỏ để làm đúng trong vài lượt, và mỗi token viết ra mua thêm một lượt đi xuôi nữa."
        ],
        "metrics": [
          {
            "label": "Bước 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Token đã viết được đọc lại",
        "text": [
          "Mỗi token mới đều nhìn lại mọi token trước đó, nên \"340\" luôn sẵn có khi model tính tiếp \"17 × 4 = 68\".",
          "Văn bản nó viết đóng vai <b>bộ nhớ làm việc</b>: kết quả trung gian được giữ trên trang giấy chứ không phải nhồi vào một lượt."
        ],
        "takeaway": "Thứ model viết ra, nó có thể đọc lại ở token tiếp theo.",
        "subs": {
          "pad": "340 và 68"
        },
        "metrics": [
          {
            "label": "Bước 1",
            "value": "340"
          },
          {
            "label": "Bước 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Nhiều token hơn, tính nhiều hơn, đáp đúng",
        "text": [
          "Cộng hai kết quả đã giữ, 340 + 68, ra 408. Chính xác.",
          "Các <b>token suy nghĩ</b> thêm này tốn thời gian, nhưng giúp model chi nhiều tính toán hơn cho câu hỏi khó và lưu giữ kết quả trung gian."
        ],
        "takeaway": "Token suy nghĩ đánh đổi thời gian lấy lượng tính toán và bộ nhớ.",
        "metrics": [
          {
            "label": "Đáp ngay",
            "value": "418 ✗"
          },
          {
            "label": "Viết bước",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model trả lời sai \"What is 38 × 46?\" khi bị ép chỉ đáp một con số, nhưng lại đúng khi được phép trình bày cách làm. Vì sao?",
        "options": [
          "Trình bày cách làm khiến lượt đi xuôi của mỗi token lớn hơn",
          "Mỗi bước viết ra thêm các lượt đi xuôi và giữ kết quả trung gian trong văn bản để đọc lại",
          "Trình bày cách làm bật một máy tính tích hợp sẵn",
          "Câu trả lời chỉ có số dùng một model nhỏ hơn"
        ],
        "why": "Lượng tính mỗi token là cố định. Nhiều token hơn nghĩa là nhiều lượt hơn, và các bước đã viết nằm lại trong ngữ cảnh làm bộ nhớ làm việc."
      }
    ]
  },
  "test-time-compute": {
    "title": "Chi nhiều hơn lúc trả lời",
    "summary": "Cùng một model được cấp thêm token suy nghĩ hoặc thêm lượt thử: bài khó tăng từ 20% lên 78% đúng, bài dễ đứng yên, còn hóa đơn thì phình ra.",
    "nodes": {
      "easy": {
        "label": "Câu dễ",
        "sub": "thủ đô nước Pháp?",
        "tag": "Ana hỏi"
      },
      "hard": {
        "label": "Câu khó",
        "sub": "hình học olympiad",
        "tag": "Ana hỏi"
      },
      "model": {
        "label": "Cùng model",
        "sub": "nghĩ 0 token"
      },
      "vote": {
        "label": "Bỏ phiếu đa số",
        "sub": "đáp án phổ biến nhất"
      },
      "eacc": {
        "label": "Câu dễ: đúng",
        "sub": "95% số lần"
      },
      "hacc": {
        "label": "Câu khó: đúng",
        "sub": "20% số lần"
      },
      "rule": {
        "label": "Chi đúng chỗ",
        "sub": "dễ: đáp ngay · khó: nghĩ"
      }
    },
    "edges": {
      "m-e": "trả lời",
      "m-h": "trả lời"
    },
    "steps": [
      {
        "title": "Hai câu hỏi, không suy nghĩ",
        "text": [
          "Ana hỏi một model hai câu và cho nó đáp ngay. Ở câu dễ nó đúng 95% số lần; ở bài hình học khó chỉ 20%.",
          "Số token nó được nghĩ trước là <b>ngân sách suy nghĩ</b>. Ở đây là 0. (Mọi số trên đường cong trong bài đều mang tính minh họa.)"
        ],
        "metrics": [
          {
            "label": "Token suy nghĩ",
            "value": "0"
          },
          {
            "label": "Câu khó đúng",
            "value": "20%"
          }
        ],
        "flows": [
          "dễ",
          "khó",
          "Paris",
          "đoán"
        ]
      },
      {
        "title": "Nghĩ trước 1.000 token",
        "text": [
          "Giờ mỗi câu trả lời được nghĩ trước 1.000 token. Câu khó nhảy lên 45%; câu dễ hầu như không nhích, từ 95% lên 96%.",
          "Lượng tính toán chi ra lúc trả lời chứ không phải lúc huấn luyện gọi là <b>test-time compute</b>."
        ],
        "subs": {
          "model": "nghĩ 1.000 token",
          "eacc": "96% số lần",
          "hacc": "45% số lần"
        },
        "metrics": [
          {
            "label": "Token suy nghĩ",
            "value": "1.000"
          },
          {
            "label": "Câu khó đúng",
            "value": "45%"
          },
          {
            "label": "Chờ",
            "value": "≈ 4 giây"
          }
        ],
        "flows": [
          "khó",
          "1.000 token"
        ]
      },
      {
        "title": "Gấp mười lần, lợi ích nhỏ lại",
        "text": [
          "Ở 10.000 token, câu khó đạt 70%. Gấp mười lần số token mua thêm 25 điểm, trong khi 1.000 token đầu cũng đã mua 25 điểm.",
          "Đường cong thoải dần đó là <b>lợi ích giảm dần</b>. Với tốc độ tối đa 240 token/giây, Ana giờ phải chờ ít nhất 42 giây."
        ],
        "subs": {
          "model": "nghĩ 10.000 token",
          "hacc": "70% số lần"
        },
        "metrics": [
          {
            "label": "Token suy nghĩ",
            "value": "10.000"
          },
          {
            "label": "Câu khó đúng",
            "value": "70%"
          },
          {
            "label": "Chờ",
            "value": "≈ 42 giây"
          }
        ],
        "flows": [
          "khó",
          "10.000 token"
        ]
      },
      {
        "title": "Hoặc hỏi 8 lần rồi bỏ phiếu",
        "text": [
          "Một cách chi khác: lấy mẫu 8 câu trả lời rồi giữ đáp án xuất hiện nhiều nhất. Đáp án sai phân tán; đáp án đúng thường trùng nhau.",
          "Cách <b>bỏ phiếu đa số (majority voting)</b> này đẩy câu khó lên 78%, với 8 mẫu mỗi mẫu 10.000 token: tốn gấp 8 lần số token."
        ],
        "subs": {
          "hacc": "78% số lần"
        },
        "metrics": [
          {
            "label": "Số mẫu",
            "value": "8"
          },
          {
            "label": "Câu khó đúng",
            "value": "78%"
          },
          {
            "label": "Token",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 câu trả lời",
          "5 / 8 trùng"
        ]
      },
      {
        "title": "Chi ở nơi sinh lời",
        "text": [
          "Nghĩ 10.000 token về thủ đô nước Pháp vẫn chỉ ra 96%, nhưng tốn kém hơn rất nhiều.",
          "Vì thế các model suy luận dùng <b>ngân sách thích ứng</b>: đáp ngay câu dễ và chỉ nghĩ lâu ở câu khó. Nhiều API cho phép bạn chỉnh mức nỗ lực."
        ],
        "takeaway": "Nghĩ nhiều giúp bài khó, tốn thời gian lẫn tiền, và vô ích với bài dễ.",
        "subs": {
          "model": "ngân sách theo câu",
          "eacc": "95%, không cần nghĩ"
        },
        "metrics": [
          {
            "label": "Dễ, 0 token",
            "value": "95%"
          },
          {
            "label": "Dễ, 10.000",
            "value": "96%"
          }
        ],
        "flows": [
          "dễ",
          "Paris, ngay"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một bot hỗ trợ trả lời \"Giờ mở cửa của bạn là mấy giờ?\" với mức suy luận đặt ở tối đa. Điều gì thay đổi?",
        "options": [
          "Câu trả lời chính xác hơn rất nhiều",
          "Độ chính xác tăng không đáng kể, nhưng trả lời chậm và tốn tiền hơn",
          "Model nhớ giờ mở cửa tốt hơn cho lần sau",
          "Không đổi gì: token suy nghĩ miễn phí"
        ],
        "why": "Test-time compute phát huy ở bài toán khó. Tra cứu dễ vốn đã đúng sẵn, nên nghĩ thêm chỉ tăng độ trễ và chi phí token."
      },
      {
        "q": "Vì sao chọn đáp án phổ biến nhất trong 8 mẫu lại thắng việc lấy 1 mẫu ở bài toán khó?",
        "options": [
          "8 mẫu được tính trung bình thành một số tốt hơn",
          "Đáp án sai hay tản mác khác nhau, còn đáp án đúng thường hội tụ về cùng kết quả",
          "Lấy mẫu 8 lần giúp huấn luyện lại model"
        ],
        "why": "Sai sót phân tán ra nhiều đáp án sai khác nhau; các đường suy luận đúng hội tụ về cùng một kết quả nên phiếu bầu nghiêng về nó."
      }
    ]
  }
});
