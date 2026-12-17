// Tiếng Việt: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Bắt đầu",
      "phase": "Bắt đầu",
      "intro": [
        "Một LLM đọc chữ của bạn dưới dạng số, đẩy chúng qua một chồng các lớp rồi chọn một token tiếp theo. Rồi nó lặp lại.",
        "• Mọi thứ khác trong khóa học này đều là một phần của vòng lặp đó, hoặc cách các con số đó được học.",
        "• Không cần toán gì ngoài phép nhân và phép cộng."
      ]
    },
    "step-1": {
      "title": "Mạng nơ-ron",
      "phase": "Cỗ máy",
      "intro": [
        "Mạng nơ-ron là một hàm lớn ghép từ các phần đơn giản: nhân, cộng, bẻ cong. Huấn luyện sẽ nhích các con số của nó cho đến khi câu trả lời tốt hơn.",
        "• Loss cho biết câu trả lời sai bao nhiêu; gradient cho biết nên nhích mỗi con số theo hướng nào.",
        "• Backpropagation tìm hướng đó cho hàng tỷ con số cùng lúc."
      ]
    },
    "step-2": {
      "title": "Từ dưới dạng số",
      "phase": "Cỗ máy",
      "intro": [
        "Model không đọc được chữ cái. Văn bản được cắt thành token, mỗi token thành một id, và mỗi id thành một dãy số dài.",
        "• Những từ dùng theo cách giống nhau sẽ có vector gần nhau.",
        "• Các model cũ đọc từng token một và hay quên phần đầu của câu dài."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "Cỗ máy",
      "intro": [
        "Attention cho phép mọi token nhìn lại các token trước đó và kéo về thứ nó cần, tất cả cùng lúc thay vì từng cái một.",
        "• Mỗi token đặt một câu hỏi (query) và mọi token trước đó đưa ra một nhãn (key) cùng nội dung (value).",
        "• Nhiều head cùng tìm kiếm những thứ khác nhau tại một thời điểm."
      ]
    },
    "step-4": {
      "title": "Transformer",
      "phase": "Cỗ máy",
      "intro": [
        "Transformer xếp chồng cùng một khối hàng chục lần: attention, rồi một mạng nhỏ cho mỗi token, mỗi bước cộng kết quả vào dòng dữ liệu chính.",
        "• Vị trí được trộn vào để thứ tự từ có ý nghĩa.",
        "• Ở đỉnh, điểm số cho mọi token trong bộ từ vựng sẽ chọn ra token tiếp theo."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Cách tạo ra nó",
      "intro": [
        "Pre-training cho model xem hàng nghìn tỷ token văn bản và hỏi đi hỏi lại một việc: đoán token tiếp theo.",
        "• Dữ liệu được lọc và loại trùng trước; chất lượng quan trọng ngang kích thước.",
        "• Công việc được chia qua hàng nghìn GPU trong nhiều tuần."
      ]
    },
    "step-6": {
      "title": "Dữ liệu hội thoại",
      "phase": "Cách tạo ra nó",
      "intro": [
        "Một model sau pre-training chỉ viết tiếp văn bản chứ không trả lời. Để tạo trợ lý, trước hết bạn cần các ví dụ hội thoại.",
        "• Các special token đánh dấu ai đang nói.",
        "• Nhiều ví dụ hiện nay do các model khác viết rồi đem lọc lại."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Cách tạo ra nó",
      "intro": [
        "Supervised fine-tuning huấn luyện model trên các cuộc hội thoại đó để nó học dáng dấp một câu trả lời tốt.",
        "• Chỉ chấm điểm các token câu trả lời, không chấm câu hỏi.",
        "• Huấn luyện quá tay trên tập hẹp thì nó sẽ quên những gì đã biết."
      ]
    },
    "step-8": {
      "title": "Alignment",
      "phase": "Cách tạo ra nó",
      "intro": [
        "Con người xếp hạng hai câu trả lời dễ hơn nhiều so với viết một câu hoàn hảo. Huấn luyện theo sở thích biến các xếp hạng đó thành model tốt hơn.",
        "• RLHF huấn luyện một reward model trước; DPO học trực tiếp từ các cặp.",
        "• Với câu trả lời kiểm tra được, học tăng cường có thể dạy khả năng suy luận."
      ]
    },
    "step-9": {
      "title": "Suy luận",
      "phase": "Cách tạo ra nó",
      "intro": [
        "Model suy luận viết một chuỗi suy nghĩ dài trước khi trả lời. Các token đó là bộ nhớ làm việc, và nhiều hơn thường cho câu trả lời tốt hơn.",
        "• Suy nghĩ tốn thời gian và token ngay lúc trả lời.",
        "• Một số bài toán hưởng lợi lớn từ nó; bài đơn giản thì không."
      ]
    },
    "step-10": {
      "title": "Đánh giá",
      "phase": "Cách tạo ra nó",
      "intro": [
        "Một model tốt đến đâu? Benchmark, perplexity và bình chọn của người dùng trả lời những góc độ khác nhau của câu hỏi đó.",
        "• Model từng thấy đề thi lúc huấn luyện sẽ đạt điểm cao giả tạo.",
        "• Bình chọn đối đầu xếp hạng chatbot giống cách cờ vua xếp hạng kỳ thủ."
      ]
    },
    "step-11": {
      "title": "Inference",
      "phase": "Vận hành nó",
      "intro": [
        "Chạy model nghĩa là đẩy toàn bộ con số của nó qua bộ nhớ cho mỗi token. Bộ nhớ, chứ không phải phép tính, thường là nút thắt.",
        "• Ít bit hơn cho mỗi số giúp thu nhỏ model mà ít mất chất lượng.",
        "• Một model nhỏ có thể nháp trước các token để model lớn kiểm tra."
      ]
    },
    "step-12": {
      "title": "Vì sao nó sai",
      "phase": "Vận hành nó",
      "intro": [
        "Nhiều lỗi kỳ lạ xuất phát từ cách model được tạo ra: nó thấy token chứ không thấy chữ cái; nó học đến một mốc thời gian; nó được thưởng khi làm hài lòng người dùng.",
        "• Biết nguyên nhân sẽ giúp bạn biết cách xử lý."
      ]
    },
    "step-13": {
      "title": "Nhìn vào bên trong",
      "phase": "Vận hành nó",
      "intro": [
        "Các nhà nghiên cứu nay có thể tìm ra những hướng bên trong model đại diện cho khái niệm, và model cũng đọc được ảnh bằng cách biến chúng thành token.",
        "• Tăng hoặc giảm một hướng sẽ làm thay đổi điều model nói."
      ]
    },
    "step-14": {
      "title": "Phỏng vấn",
      "phase": "Vận hành nó",
      "intro": [
        "Ghép tất cả lại: giải thích cách một mô hình chat được xây dựng và cách nó trả lời, từ văn bản web thô đến từng token trên màn hình bạn."
      ]
    }
  }
});
