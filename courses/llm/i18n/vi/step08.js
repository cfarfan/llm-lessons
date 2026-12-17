// Tiếng Việt: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: reward model học gu của bạn",
    "summary": "Ben xếp hạng hai câu trả lời, một reward model học cách chấm chúng 0,8 và 0,3, rồi học tăng cường đẩy mô hình chat về phía điểm cao dưới sợi dây giữ về bản cũ.",
    "nodes": {
      "pol": {
        "label": "Mô hình chat",
        "sub": "sau SFT"
      },
      "a": {
        "label": "Câu trả lời A",
        "sub": "ví von dễ hiểu"
      },
      "b": {
        "label": "Câu trả lời B",
        "sub": "đặc thuật ngữ"
      },
      "ben": {
        "label": "Ben",
        "sub": "so sánh"
      },
      "rm": {
        "label": "Reward model",
        "sub": "một điểm mỗi câu"
      },
      "ref": {
        "label": "Bản đóng băng",
        "sub": "model SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "phần thưởng",
      "f-p": "dây giữ KL"
    },
    "steps": [
      {
        "title": "So sánh dễ hơn tự viết",
        "text": [
          "Ana hỏi: \"Hãy giải thích hố đen cho một đứa trẻ 10 tuổi.\" Model sau fine-tuning viết hai câu trả lời. Viết một câu hoàn hảo thì khó; chọn xem câu nào hay hơn trong hai câu thì nhanh.",
          "Lựa chọn đó là một <b>ưu tiên (preference)</b>."
        ],
        "flows": [
          "trả lời A",
          "trả lời B"
        ],
        "callout": "A: \"một xoáy hút mạnh đến mức cả ánh sáng cũng rơi vào\" · B: \"vận tốc thoát lớn hơn c\""
      },
      {
        "title": "Ben chọn câu tốt hơn",
        "text": [
          "Ben đọc cả hai rồi đánh dấu A tốt hơn B. Một prompt kèm câu được chọn và câu bị loại là một <b>cặp ưu tiên (preference pair)</b>.",
          "Các phòng lab thu thập từ hàng trăm nghìn đến hàng triệu cặp (Llama 2 dùng khoảng 1,4 triệu)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Reward model học cách chấm điểm",
        "text": [
          "Một <b>reward model</b>, vốn là mô hình ngôn ngữ xuất ra một con số duy nhất, được huấn luyện trên các cặp đó để câu được chọn có điểm cao hơn câu bị loại.",
          "Sau huấn luyện nó chấm A 0,8 và B 0,3 (điểm minh họa), và có thể chấm cả những câu Ben chưa từng thấy."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Điểm A",
            "value": "0,8"
          },
          {
            "label": "Điểm B",
            "value": "0,3"
          }
        ],
        "flows": [
          "các cặp"
        ]
      },
      {
        "title": "Học tăng cường đuổi theo điểm số",
        "text": [
          "Giờ mô hình chat trả lời hàng nghìn prompt mới. Reward model chấm từng câu, và <b>PPO</b>, một phương pháp học tăng cường, nhích model về phía những gì đạt điểm cao.",
          "Không cần người trong vòng lặp này: hàng triệu lượt chấm trong vài giờ."
        ],
        "metrics": [
          {
            "label": "Lượt người chấm",
            "value": "0"
          }
        ],
        "flows": [
          "câu trả lời mới",
          "+0,8"
        ]
      },
      {
        "title": "Giữ nó bằng sợi dây buộc",
        "text": [
          "Chỉ đuổi theo điểm số, model sẽ tìm ra mánh lới mà reward model đánh giá quá cao, như viết dài dòng, nịnh nọt. Để chặn điều đó, mỗi bước còn phải chịu một <b>phạt KL (KL penalty)</b> nếu trôi xa bản sao đóng băng của model SFT."
        ],
        "takeaway": "RLHF: người xếp hạng, reward model học cách xếp hạng, RL tối đa hóa nó dưới sợi dây KL.",
        "flows": [
          "phần thưởng",
          "giữ gần bản cũ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao phải huấn luyện một reward model thay vì để người gán nhãn chấm mọi câu trả lời trong quá trình RL?",
        "options": [
          "Người gán nhãn không thể so sánh câu trả lời",
          "RL cần hàng triệu lượt chấm, nhiều hơn rất nhiều so với khả năng chấm kịp của con người",
          "Reward model luôn chính xác hơn con người"
        ],
        "why": "Reward model chắt lọc hàng nghìn phép so sánh của con người thành bộ chấm điểm chạy bao nhiêu lần tùy nhu cầu của RL."
      },
      {
        "q": "Một đội bỏ phạt KL để huấn luyện nhanh hơn. Điểm thưởng tăng vọt, nhưng câu trả lời trở nên dài dòng và tâng bốc. Đây là hiện tượng gì?",
        "options": [
          "Quên thảm khốc",
          "Reward hacking: khai thác lỗ hổng của reward model",
          "Overfitting tokenizer"
        ],
        "why": "Reward model chỉ là bản sao không hoàn hảo của thị hiếu con người. Không có dây giữ về model gốc, RL trôi về phía bất cứ thứ gì đánh lừa được nó."
      }
    ]
  },
  "dpo": {
    "title": "DPO: học trực tiếp từ các cặp",
    "summary": "Với cùng cặp Ben đã xếp hạng, DPO bỏ qua reward model: nó tăng xác suất câu được chọn và giảm xác suất câu bị loại, đo so với một bản sao đóng băng.",
    "nodes": {
      "pair": {
        "label": "Cặp ưu tiên",
        "sub": "chọn A · loại B"
      },
      "pol": {
        "label": "Mô hình chat",
        "sub": "đang huấn luyện"
      },
      "ref": {
        "label": "Bản tham chiếu",
        "sub": "bản SFT đóng băng"
      },
      "a": {
        "label": "Được chọn A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Bị loại B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "không cần"
      }
    },
    "edges": {
      "m-a": "tăng",
      "m-b": "giảm"
    },
    "steps": [
      {
        "title": "Bỏ qua khâu trung gian",
        "text": [
          "RLHF huấn luyện một reward model rồi chạy học tăng cường dựa trên nó. <b>DPO</b> (Direct Preference Optimization) đạt cùng mục tiêu chỉ từ các cặp ưu tiên, bằng một hàm loss huấn luyện thông thường."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "không"
          },
          {
            "label": "Vòng lặp RL",
            "value": "không"
          }
        ],
        "flows": [
          "các cặp"
        ]
      },
      {
        "title": "Bản đóng băng chấm điểm xuất phát",
        "text": [
          "Lấy lại cặp của Ben: chọn A, loại B. Một <b>model tham chiếu</b> đóng băng, tức model SFT, gán cho mỗi câu trả lời đầy đủ một log-xác suất: A −40, B −38 (minh họa).",
          "Trước DPO, model thậm chí hơi thiên về B hơn."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Đẩy hai câu tách xa nhau",
        "text": [
          "Mỗi bước huấn luyện tăng log-xác suất của câu được chọn và giảm của câu bị loại, cả hai đều tính tương đối so với bản tham chiếu: <b>log-ratio</b>.",
          "Sau huấn luyện: A −36 (+4 so với tham chiếu), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A so với ref",
            "value": "+4"
          },
          {
            "label": "B so với ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "Hàm loss, với β làm dây giữ",
        "text": [
          "DPO nhân mỗi độ lệch với <b>β</b> (ở đây là 0,1): A +0,4, B −0,7, tạo biên cách (margin) 1,1. Loss bằng −ln σ(margin): 0,69 lúc đầu (margin 0), nay còn ≈ 0,29.",
          "β đóng vai phạt KL của RLHF: β càng lớn, model càng bám sát bản tham chiếu."
        ],
        "metrics": [
          {
            "label": "Margin",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Đơn giản hơn nên được dùng rộng rãi",
        "text": [
          "Một model huấn luyện và một bản đóng băng, không reward model, không sinh mẫu khi huấn luyện. Nó học từ tập cặp cố định nên là dạng <b>ngoại tuyến (offline)</b>: rẻ và ổn định, dù không tự khám phá câu trả lời mới như RL."
        ],
        "takeaway": "DPO biến các cặp ưu tiên thẳng thành loss: câu chọn tăng, câu loại giảm, tính theo bản đóng băng.",
        "flows": [
          "các cặp",
          "tăng",
          "giảm"
        ]
      }
    ],
    "quiz": [
      {
        "q": "So với RLHF, DPO bỏ đi thứ gì?",
        "options": [
          "Các cặp ưu tiên do người chấm",
          "Reward model riêng biệt và vòng lặp lấy mẫu RL",
          "Model đã pre-train"
        ],
        "why": "DPO vẫn cần các cặp ưu tiên, nhưng biến chúng trực tiếp thành một hàm loss trên mô hình chat, chỉ kèm thêm một bản tham chiếu đóng băng."
      },
      {
        "q": "Với β = 0,1, huấn luyện đẩy câu được chọn lên +2 và câu bị loại xuống −3 (log-xác suất so với bản tham chiếu). Margin bằng bao nhiêu?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. Loss −ln σ(margin) giảm khi margin tăng."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Dạy suy luận bằng đáp án kiểm tra được",
    "summary": "Model thử giải 17 × 24 tám lần; bộ kiểm tra tìm thấy 3 đáp án đúng, và GRPO thưởng các lần trên trung bình; bộ kiểm tra thay thế reward model.",
    "nodes": {
      "prob": {
        "label": "Bài toán",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Model",
        "sub": "nghĩ rồi trả lời"
      },
      "group": {
        "label": "Nhóm 8 lần",
        "sub": "8 lần thử"
      },
      "check": {
        "label": "Bộ kiểm tra",
        "sub": "đáp án = 408?"
      },
      "adv": {
        "label": "Lợi thế",
        "sub": "so với trung bình nhóm"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "lấy mẫu ×8",
      "c-a": "phần thưởng",
      "a-m": "cập nhật"
    },
    "steps": [
      {
        "title": "Đáp án mà chương trình kiểm tra được",
        "text": [
          "\"What is 17 × 24?\" có đúng một đáp án là 408, và một chương trình có thể kiểm tra ngay lập tức. Unit test cho code cũng vậy.",
          "Điểm đến từ phép kiểm tra như thế gọi là <b>phần thưởng xác minh được (verifiable reward)</b>: không cần người chấm, không có reward model để qua mặt."
        ],
        "metrics": [
          {
            "label": "Đáp án đúng",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Lấy mẫu một nhóm lần thử",
        "text": [
          "Model giải cùng một bài toán 8 lần, mỗi lần đều viết ra lập luận. Lấy mẫu có chút ngẫu nhiên giúp các lần thử khác nhau.",
          "8 lần thử này tạo thành một <b>nhóm (group)</b>."
        ],
        "metrics": [
          {
            "label": "Số lần thử",
            "value": "8"
          }
        ],
        "flows": [
          "lần thử"
        ]
      },
      {
        "title": "Kiểm tra từng lần",
        "text": [
          "Bộ kiểm tra so từng đáp án cuối với 408. Ba lần làm đúng nhận <b>phần thưởng (reward)</b> bằng 1; năm lần còn lại (398, 418, 388, 418, 428) nhận 0."
        ],
        "subs": {
          "group": "3 đúng · 5 sai"
        },
        "metrics": [
          {
            "label": "Đúng",
            "value": "3 / 8"
          },
          {
            "label": "Sai",
            "value": "5 / 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "So sánh trong nội bộ nhóm",
        "text": [
          "Phần thưởng trung bình của nhóm là 3/8 = 0,375. <b>Lợi thế (advantage)</b> của mỗi lần thử bằng phần thưởng trừ trung bình đó rồi chia độ lệch chuẩn (0,484): lần đúng +1,29, lần sai −0,77.",
          "Trên trung bình được đẩy lên, dưới trung bình bị đẩy xuống; tổng lực đẩy triệt tiêu nhau."
        ],
        "metrics": [
          {
            "label": "Trung bình",
            "value": "0,375"
          },
          {
            "label": "Đúng",
            "value": "+1,29"
          },
          {
            "label": "Sai",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Củng cố cách làm hiệu quả",
        "text": [
          "Mọi token của ba lần đúng, kể cả phần suy luận, trở nên dễ xuất hiện hơn; năm lần sai thì ít đi. Lặp qua hàng nghìn bài toán, model học cách suy luận cẩn thận hơn.",
          "Đây là <b>GRPO</b> (Group Relative Policy Optimization): trung bình nhóm thay cho critic model."
        ],
        "takeaway": "Thử nhiều lần, kiểm tra đáp án rồi củng cố những lần vượt trung bình nhóm.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "không"
          },
          {
            "label": "Critic model",
            "value": "không"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "lần thử sau"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Với một bài toán, cả 8 lần thử đều đúng. GRPO học được gì từ nhóm này?",
        "options": [
          "Rất nhiều: mọi lần thử đều được thưởng",
          "Không gì cả: mọi lợi thế đều bằng 0 vì không lần nào vượt trung bình",
          "Nó làm câu trả lời ngắn hơn"
        ],
        "why": "Lợi thế là phần thưởng trừ trung bình nhóm. Nếu mọi phần thưởng bằng nhau thì mọi lợi thế đều bằng 0; bài quá dễ hoặc quá khó không dạy được gì."
      },
      {
        "q": "Trong thiết lập này, vì sao không cần cả reward model lẫn critic (value) model?",
        "options": [
          "Bộ kiểm tra cung cấp phần thưởng, còn trung bình nhóm làm mốc so sánh",
          "Nó chép đáp án từ một model lớn hơn",
          "Nó dùng bảng xếp hạng của người thay thế"
        ],
        "why": "Bộ kiểm tra cho phần thưởng trực tiếp, và trung bình nhóm của GRPO thay thế critic. (Bản thân GRPO cũng có thể dùng reward model, như trong DeepSeekMath.)"
      }
    ]
  }
});
