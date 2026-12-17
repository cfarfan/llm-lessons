// Tiếng Việt: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Văn bản thành token id",
    "summary": "Prompt của Ana được cắt thành 5 mảnh quen thuộc rồi đổi thành 5 con số; còn một từ hiếm sẽ bị cắt thành nhiều mảnh nhỏ hơn.",
    "nodes": {
      "ana": {
        "label": "Prompt của Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "cắt văn bản thành mảnh"
      },
      "pieces": {
        "label": "Token",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Từ vựng",
        "sub": "mỗi mảnh có một id"
      },
      "ids": {
        "label": "Token id",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Cách chọn mảnh",
        "sub": "gộp cặp xuất hiện nhiều nhất, lặp đi lặp lại"
      }
    },
    "edges": {
      "a-t": "văn bản",
      "t-p": "tách",
      "p-v": "tra cứu",
      "v-i": "id"
    },
    "steps": [
      {
        "title": "Model không đọc được chữ cái",
        "text": [
          "Model chỉ làm số học, nên 24 ký tự của Ana phải biến thành số trước.",
          "<b>Tokenizer</b> làm việc đó. Nó chạy trước và sau model, biến văn bản thành số và đổi số ngược lại thành văn bản."
        ],
        "metrics": [
          {
            "label": "Ký tự",
            "value": "24"
          }
        ],
        "flows": [
          "văn bản"
        ]
      },
      {
        "title": "Cắt thành các mảnh quen thuộc",
        "text": [
          "Tokenizer cắt văn bản thành những mảnh nó từng thấy. Mỗi mảnh là một <b>token</b>.",
          "Từ thông dụng thường là một token, và dấu cách đứng trước từ cũng thuộc về nó: \" capital\", chứ không phải \"capital\". 24 ký tự, 5 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          },
          {
            "label": "Ký tự mỗi token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 token"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Mỗi mảnh có một id",
        "text": [
          "Danh sách cố định mọi mảnh mà tokenizer biết gọi là <b>bộ từ vựng (vocabulary)</b>. Vị trí của mỗi mảnh trong danh sách là id của nó.",
          "Trong danh sách 50.257 mảnh của GPT-2, \" France\" là 4881. Model 7B của ta có danh sách riêng 32.000 mảnh, với các id khác."
        ],
        "takeaway": "Văn bản → token → id. Model chỉ bao giờ thấy các id.",
        "metrics": [
          {
            "label": "Từ vựng GPT-2",
            "value": "50.257"
          },
          {
            "label": "Model 7B",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Từ hiếm bị tách thành nhiều mảnh",
        "text": [
          "Ana gõ <em>counterintuitively</em>. Nó không có trong bộ từ vựng GPT-2 dưới dạng một mảnh, nên bị cắt thành các phần quen thuộc: counter · intuitive · ly, 3 token.",
          "Các mảnh nhỏ hơn từ là <b>subword</b>. Mọi văn bản đều đánh vần được bằng chúng, xuống tận từng byte đơn, nên không bao giờ có từ lạ."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Số từ",
            "value": "1"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 token"
        ]
      },
      {
        "title": "Các mảnh được học từ văn bản",
        "text": [
          "Không ai tự viết bộ từ vựng. <b>Byte-pair encoding</b> bắt đầu từ từng byte đơn và liên tục gộp cặp xuất hiện nhiều nhất trong kho văn bản lớn cho đến khi đầy danh sách.",
          "Từ phổ biến sẽ nguyên vẹn; từ hiếm ở dạng từng mảnh. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE từng bước</a>."
        ],
        "takeaway": "Văn bản phổ biến tốn ít token; văn bản hiếm tốn nhiều token.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 mảnh đã học"
        },
        "flows": [
          "gộp cặp"
        ],
        "callout": "\"t\" + \"h\" → \"th\", rồi \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Một model có ngữ cảnh 4.096 token. Chứa được khoảng bao nhiêu từ tiếng Anh?",
        "options": [
          "Đúng 4.096",
          "Khoảng 3.000, vì từ phổ biến tốn một token còn từ hiếm tốn vài token",
          "Khoảng 16.000, mỗi ký tự một token",
          "Chỉ phụ thuộc vào số câu"
        ],
        "why": "Giới hạn được tính theo token chứ không theo từ. Tiếng Anh trung bình khoảng 0,75 từ mỗi token, nên 4.096 token vào khoảng 3.000 từ."
      },
      {
        "q": "Một đội chuyển sang model có tokenizer khác nhưng vẫn gửi token id của model cũ. Chuyện gì xảy ra?",
        "options": [
          "Không sao, id là chuẩn chung giữa các model",
          "Các id trỏ sang những mảnh khác trong bộ từ vựng mới nên model đọc ra rác",
          "Model mới tự động chuyển đổi chúng",
          "Chỉ các từ hiếm bị ảnh hưởng"
        ],
        "why": "Mỗi tokenizer có bộ từ vựng và cách đánh số riêng. 4881 là \" France\" trong GPT-2 nhưng là thứ khác ở model khác: hãy luôn gửi văn bản hoặc id từ đúng tokenizer."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Mỗi id thành một vector",
    "summary": "Token id 4881 (\" France\" theo cách đánh số của GPT-2) chọn một hàng 4.096 số. Vẽ trên phác thảo 2-D, từ giống nhau đứng gần và bước từ man đến woman giống hệt từ king đến queen.",
    "nodes": {
      "id": {
        "label": "Token id",
        "sub": "GPT-2 id 4881 = \" France\""
      },
      "table": {
        "label": "Bảng embedding",
        "sub": "32.000 hàng × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "hàng 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "gần France"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "hàng 4881",
      "t-f": "vector",
      "f-i": "gần",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Phác thảo 2-D minh họa không gian vector"
    },
    "steps": [
      {
        "title": "Một id chọn ra một hàng",
        "text": [
          "Model giữ một bảng có một hàng cho mỗi token từ vựng: 32.000 hàng gồm 4.096 số. Id 4881 (\" France\" theo cách đánh số của GPT-2, giữ ở đây làm nhãn) chọn hàng 4881.",
          "Hàng đó là <b>embedding</b> của token, một vector: một dãy số mà bạn cũng có thể xem như một điểm trong không gian."
        ],
        "metrics": [
          {
            "label": "Bảng",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Số lượng số",
            "value": "≈ 131 triệu"
          }
        ],
        "flows": [
          "4881",
          "4.096 số"
        ],
        "callout": "hàng 4881: 0,012; −0,31; 0,27; … (4.096)"
      },
      {
        "title": "Từ dùng giống nhau nằm gần nhau",
        "text": [
          "Ép 4.096 chiều xuống bản phác thảo 2-D và France nằm sát ngay cạnh Italy: cả hai xuất hiện trong những kiểu câu giống nhau.",
          "Độ gần được đo bằng góc giữa các vector, gọi là <b>cosine similarity</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Xem thêm về cosine</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "gần"
          }
        ],
        "flows": [
          "tương đồng"
        ]
      },
      {
        "title": "Một bước dịch có thể mang ý nghĩa",
        "text": [
          "Trong phác thảo minh họa này, man ở (1, 1) và woman ở (1, 3). Bước dịch giữa chúng, (0, 2), là một <b>hướng</b>.",
          "Các hướng trong không gian có thể đại diện cho khái niệm: ở đây đại khái là \"nam → nữ\"."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Cùng bước dịch đó đúng ở chỗ khác",
        "text": [
          "King nằm ở (5, 1). Cộng cùng bước (0, 2) đó và bạn đáp xuống (5, 3): queen.",
          "Vậy king − man + woman ≈ queen. Phép <b>số học vector</b> này chỉ đúng gần đúng trong model thật, nhưng nó cho thấy ý nghĩa được lưu dưới dạng hình học."
        ],
        "takeaway": "Nghĩa giống nhau → điểm gần nhau; một quan hệ → một hướng.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Không ai tự đặt các điểm này",
        "text": [
          "Bảng bắt đầu bằng các con số ngẫu nhiên. Huấn luyện nhích từng hàng, giống mọi trọng số khác, cho đến khi các token dùng trong ngữ cảnh tương tự có vector gần nhau.",
          "Nên embedding là thứ <b>được học</b>: 131 triệu trong 7 tỷ tham số của model nằm gọn trong đúng một bảng này."
        ],
        "takeaway": "Embedding là một hàng số được học; vị trí của nó mang ý nghĩa.",
        "subs": {
          "table": "học khi huấn luyện"
        },
        "metrics": [
          {
            "label": "Bảng",
            "value": "≈ 131 triệu tham số"
          },
          {
            "label": "Tỷ lệ trong 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "hàng đã học"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong không gian embedding của model, \"Monday\" và \"Tuesday\" nằm rất gần nhau. Vì sao?",
        "options": [
          "Có người đã gom các thứ trong tuần bằng tay",
          "Chúng xuất hiện trong những ngữ cảnh rất giống nhau ở văn bản huấn luyện",
          "Token id của chúng đứng cạnh nhau",
          "Chúng có cùng số chữ cái"
        ],
        "why": "Embedding được học từ cách dùng. Những từ điền vào cùng vị trí trong câu sẽ bị đẩy về các vector tương tự nhau."
      },
      {
        "q": "Một model có từ vựng 50.000 token và vector 1.024 số. Bảng embedding của nó lớn cỡ nào?",
        "options": [
          "51.024 số",
          "Khoảng 51 triệu số",
          "Khoảng 1 tỷ số",
          "1.024 số"
        ],
        "why": "Mỗi token một hàng, mỗi chiều một cột: 50.000 × 1.024 = 51.200.000 ≈ 51 triệu số."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Vì sao đọc từng từ một thất bại",
    "summary": "Một model đời cũ đọc câu 20 từ theo từng từ một và quên mất chủ ngữ khi đọc đến động từ.",
    "nodes": {
      "w2": {
        "label": "Từ 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Bộ nhớ 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Bộ nhớ 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Bộ nhớ 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Từ 20",
        "sub": "\"are\" hay \"is\"?"
      },
      "sent": {
        "label": "Câu văn",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "ghi",
      "m2-10": "8 từ",
      "m10-19": "9 từ",
      "m19-v": "đoán",
      "att": "nhìn lại"
    },
    "steps": [
      {
        "title": "Động từ phụ thuộc vào từ thứ 2",
        "text": [
          "Để viết đúng từ thứ 20, model phải nhớ từ thứ 2: \"keys\" là số nhiều, nên động từ là \"are\" chứ không phải \"is\".",
          "Liên kết giữa các từ ở xa nhau là <b>phụ thuộc tầm xa (long-range dependency)</b>. Ngôn ngữ đầy rẫy chúng."
        ],
        "metrics": [
          {
            "label": "Khoảng cách",
            "value": "18 từ"
          }
        ]
      },
      {
        "title": "Từng từ một, một bộ nhớ duy nhất",
        "text": [
          "Mạng hồi quy (RNN) đọc từ 1, rồi từ 2, rồi từ 3, cập nhật một bộ nhớ kích thước cố định sau mỗi từ. Bộ nhớ đó là <b>trạng thái ẩn (hidden state)</b>.",
          "\"keys\" được ghi rất đậm ở từ thứ 2."
        ],
        "metrics": [
          {
            "label": "\"keys\" trong bộ nhớ",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "bộ nhớ"
        ]
      },
      {
        "title": "Mỗi từ mới lại ghi đè một chút",
        "text": [
          "Bộ nhớ giữ nguyên kích thước dù câu dài bao nhiêu, nên mỗi từ mới lại đẩy bớt nội dung cũ ra. Giả sử 80% còn lại sau mỗi từ (số minh họa): sau 8 từ, chỉ còn 0,8⁸ ≈ 17% của \"keys\".",
          "Các bản có cổng gọi là <b>LSTM</b> giữ được nhiều hơn, nhưng văn bản dài vẫn mờ dần."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" trong bộ nhớ",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 mỗi từ"
        ]
      },
      {
        "title": "Đến từ thứ 20, chủ ngữ đã biến mất",
        "text": [
          "Sau 17 lần cập nhật chỉ còn 0,8¹⁷ ≈ 2%. Danh từ gần nhất là \"house\" và \"winter\", nên model viết \"is\". Sai.",
          "Huấn luyện cũng khó sửa: phần lỗi chảy ngược qua 18 bước bị co nhỏ y như vậy, gọi là <b>tiêu biến gradient (vanishing gradient)</b>."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (sai)"
        },
        "metrics": [
          {
            "label": "\"keys\" trong bộ nhớ",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "mờ dần",
          "\"is\""
        ]
      },
      {
        "title": "Và nó rất chậm",
        "text": [
          "Từ 20 không thể bắt đầu khi từ 19 chưa xong. Câu 20 từ là 20 bước nối tiếp, và văn bản 4.096 token là 4.096 bước.",
          "Kiểu chạy <b>tuần tự</b> này khiến GPU, vốn sinh ra để làm hàng nghìn việc cùng lúc, phần lớn phải ngồi chờ."
        ],
        "metrics": [
          {
            "label": "Bước nối tiếp",
            "value": "20"
          },
          {
            "label": "Cùng một lúc",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "Cách giải quyết: nhìn thẳng lại",
        "text": [
          "Sẽ ra sao nếu từ 20 có thể nhìn thẳng vào mọi từ trước đó thay vì một bản tóm tắt mờ nhạt? Đó là <b>attention</b>: \"are\" tìm thấy \"keys\" chỉ trong một bước nhảy.",
          "Mọi vị trí có thể làm cùng lúc, rất hợp với GPU. Bước tiếp theo của khóa học sẽ nói trọn về nó."
        ],
        "takeaway": "Một bộ nhớ trượt thì mờ dần và chạy nối đuôi; attention nhìn thẳng lại và chạy song song.",
        "subs": {
          "verb": "\"are\" (đúng)"
        },
        "metrics": [
          {
            "label": "Bước tới từ 2",
            "value": "1"
          },
          {
            "label": "Chạy song song",
            "value": "cả 20"
          }
        ],
        "flows": [
          "nhìn lại"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một RNN phải tóm tắt hợp đồng dài 2.000 từ. Nó dễ sai ở phần nào nhất?",
        "options": [
          "Đoạn cuối cùng",
          "Các chi tiết từ những trang đầu, khi nó đọc tới cuối",
          "Không sai gì: bộ nhớ của nó phình to theo văn bản",
          "Chỉ sai các con số"
        ],
        "why": "Bộ nhớ của nó có kích thước cố định và bị ghi đè qua từng từ, nên các chi tiết đầu tiên mờ đi nhiều nhất khi đến cuối."
      },
      {
        "q": "Ngoài việc hay quên, vì sao RNN khó huấn luyện trên tập dữ liệu khổng lồ?",
        "options": [
          "Chúng cần dữ liệu có nhãn",
          "Mỗi từ phải chờ từ trước xong, nên không thể dàn việc ra nhiều nhân của GPU",
          "Chúng không dùng được gradient",
          "Chúng chỉ hoạt động trên từ ngắn"
        ],
        "why": "Các bước tuần tự không thể chạy cùng lúc. Attention xử lý mọi vị trí song song, đó là lý do transformer có thể mở rộng quy mô."
      }
    ]
  }
});
