// 日本語: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query、Key、Value",
    "summary": "\"The animal didn't cross the street because it was tired\" で、\"it\" が質問を投げ、前の各単語がラベルを差し出し、最も一致した単語が意味を渡します。",
    "nodes": {
      "sent": {
        "label": "例文",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "2語目"
      },
      "street": {
        "label": "street",
        "sub": "6語目"
      },
      "it": {
        "label": "it",
        "sub": "8語目: どちら？"
      },
      "mats": {
        "label": "学習済みの3つの行列",
        "sub": "vector × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" は自分が何を指すか知る必要がある",
        "text": [
          "\"it\" だけでは、animal と street のどちらを指すかわかりません。役に立つベクトルにするには、前の単語から意味を引き込む必要があります。",
          "そこで \"it\" は <b>query</b> を送ります。探しているもの（おおまかに「疲れることがあるもの」）を表すベクトルです。"
        ],
        "subs": {
          "it": "query: 何が疲れた？"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "前の各単語が key を差し出す",
        "text": [
          "前の各単語は <b>key</b> を持っています。自分が何であるかを示すベクトルです。おおまかに、\"animal\" は「生き物」、\"street\" は「場所」と名乗ります。",
          "key はまだ答えではなく、照合するためのラベルにすぎません。"
        ],
        "subs": {
          "animal": "key: 生き物",
          "street": "key: 場所"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "query と key の照合: 一致スコア",
        "text": [
          "query を各 key と比較し、単語ごとに1つの数値、一致<b>スコア</b>を出します。この例では \"animal\" が 8、\"street\" が 1 です。",
          "高いスコアは「この単語が自分の探しているものを持っている」という意味です。"
        ],
        "labels": {
          "q-a": "スコア 8",
          "q-s": "スコア 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "勝者が value を渡す",
        "text": [
          "各単語には <b>value</b>（選ばれたときに渡す中身）もあります。\"animal\" が勝ったので、主にその value が \"it\" に流れ込みます。",
          "これで \"it\" のベクトルは「疲れていた動物」という意味を帯びます。"
        ],
        "takeaway": "Query: 探しているもの。Key: 自分のラベル。Value: 渡す中身。",
        "subs": {
          "it": "it ≈ 疲れた動物"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "1語変われば一致も変わる",
        "text": [
          "今度は文末を \"because it was too wide\" に変えます。\"it\" の query は「広すぎることがあるもの」に変わりますが、key はそのままです。",
          "今度は \"street\" が 7、\"animal\" が 1 になり、street の value が流れ込みます。attention は<b>文脈依存</b>であり、単語同士の対応は固定されていません。"
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ 広すぎる通り"
        },
        "labels": {
          "q-a": "スコア 1",
          "q-s": "スコア 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "3つとも同じベクトルから作られる",
        "text": [
          "query、key、value はどこかに保存されているわけではありません。各トークンのベクトルに3つの学習済み行列を掛け（<b>射影 / projection</b>）、その場で計算します。",
          "7B モデルでは、各 attention head が1トークンにつき128個の数値からなる query、key、value を作ります。"
        ],
        "takeaway": "学習で覚えるのは行列。query、key、value は入力ごとに毎回計算される。",
        "metrics": [
          {
            "label": "1 head あたり",
            "value": "各128個"
          },
          {
            "label": "行列",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "\"Ana gave Ben the book because he asked\" で、\"he\" の query に最も一致すべき key はどの単語ですか？",
        "options": [
          "一番近い名詞である \"book\"",
          "前に登場した男性である \"Ben\"",
          "次の単語である \"asked\"",
          "\"he\" は自分自身しか参照できない"
        ],
        "why": "\"he\" は男性を探す query を出し、\"Ben\" がその key を持っています。attention は距離ではなく内容で照合します。"
      },
      {
        "q": "トークンの query、key、value はどこから来ますか？",
        "options": [
          "単語ごとの固定テーブルから検索される",
          "現在のベクトルに3つの学習済み行列を掛けて作られる",
          "tokenizer が割り当てる",
          "直前のトークンからコピーされる"
        ],
        "why": "トークンのベクトルに学習済み行列 Wq、Wk、Wv を掛けてその場で計算されるため、文脈に応じて変わります。"
      }
    ]
  },
  "attention-weights": {
    "title": "スコアが重みになる",
    "summary": "\"it\" の4つの一致スコアが、割り算、softmax、重み付き和を通る様子を、自分で検算できるすべての数値とともに見ます。",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "新しい \"it\"",
        "sub": "value の重み付き和"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "内積で生のスコアを出す",
        "text": [
          "\"it\" の query と各 key は<b>内積（dot product）</b>で比較します。2つのベクトルの要素同士を掛けてすべて足し合わせます。向きが似ているほど大きな数になります。",
          "ベクトル長 d = 4 の簡易例では、スコアは The が 1、animal が 6、street が 2、it が 3 です。"
        ],
        "subs": {
          "the": "スコア 1",
          "animal": "スコア 6",
          "street": "スコア 2",
          "itself": "スコア 3"
        },
        "metrics": [
          {
            "label": "Head 次元 d",
            "value": "4（例）"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "√d で割る",
        "text": [
          "すべてのスコアを √d = √4 = 2 で割り、0.5、3、1、1.5 にします。ベクトルが長くなると内積が大きくなり、スコアが極端だと次のステップが 0 か 1 かに偏ってしまいます。",
          "この<b>スケーリング（scaling）</b>で値を穏やかに保ちます。7B モデルでは d = 128 なので √128 ≈ 11.3 で割ります。"
        ],
        "subs": {
          "the": "1 ÷ 2 = 0.5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1.5"
        },
        "labels": {
          "t-o": "0.5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1.5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "実際の head: √128",
            "value": "≈ 11.3"
          }
        ]
      },
      {
        "title": "Softmax: 合計が1になる重みへ",
        "text": [
          "<b>Softmax</b> は各スコアで e のべき乗（1.65, 20.09, 2.72, 4.48）を取り、それぞれの値を合計 28.93 で割ります。",
          "重みは 0.057、0.694、0.094、0.155 になります。すべて正で合計が1になり、最も一致した単語が大半を占めます。"
        ],
        "subs": {
          "the": "e^0.5 = 1.65 → 0.057",
          "animal": "e^3 = 20.09 → 0.694",
          "street": "e^1 = 2.72 → 0.094",
          "itself": "e^1.5 = 4.48 → 0.155"
        },
        "labels": {
          "t-o": "0.057",
          "a-o": "0.694",
          "s-o": "0.094",
          "i-o": "0.155"
        },
        "metrics": [
          {
            "label": "合計",
            "value": "28.93"
          },
          {
            "label": "重みの和",
            "value": "1.000"
          }
        ]
      },
      {
        "title": "その重みで value を混ぜる",
        "text": [
          "各単語の value ベクトルに重みを掛けて足し合わせます。これが<b>重み付き和（weighted sum）</b>です。",
          "新しい \"it\" のベクトルは animal 0.694、自身 0.155、street 0.094、The 0.057。大半が animal で、残りが少し混ざっています。"
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "\"animal\" の割合",
            "value": "69%"
          }
        ],
        "flows": [
          "0.694 × v",
          "0.155 × v",
          "0.094 × v",
          "0.057 × v"
        ]
      },
      {
        "title": "すべてのトークンを一度に計算",
        "text": [
          "全トークンが見てよい全トークンに対して同じことを一度に行います。大きなスコア表を1つ作り、行ごとに softmax、トークンごとに重み付き和を出します。",
          "トークン同士が同じテキスト内を参照する仕組みを<b>self-attention</b>と呼びます。掛け算・足し算・softmax だけなので GPU で高速に動きます。"
        ],
        "takeaway": "スコア → ÷√d → softmax → 合計1の重み → value の重み付き和。",
        "metrics": [
          {
            "label": "手順",
            "value": "内積 · ÷√d · softmax · 和"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "スケーリング後の3つのスコアが 2, 2, 2 です。softmax はどんな attention の重みを出しますか？",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "それぞれ約 0.33",
          "0.5, 0.25, 0.25"
        ],
        "why": "softmax は等しいスコアを等しい重みに変え、重みの合計は常に1なので、各 1/3 になります。"
      },
      {
        "q": "softmax の前に内積を √d で割るのはなぜですか？",
        "options": [
          "重みの合計を1にするため",
          "長いベクトルは内積が大きくなり、softmax がほぼ1つのトークンに重みを集中させてしまうから",
          "メモリを節約するため",
          "未来のトークンを隠すため"
        ],
        "why": "スコアが大きすぎると softmax はほぼワンホットになり勾配が消失します。√d で割ることで学習できる範囲に収めます。"
      }
    ]
  },
  "causal-mask": {
    "title": "未来をのぞき見しない",
    "summary": "1つの学習文から5つの次トークン予測テストを同時に得られますが、各位置が自分より後ろの単語を見られないように塞ぐ必要があります。",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "\" capital\" を予測"
      },
      "r2": {
        "label": "capital",
        "sub": "\" of\" を予測"
      },
      "r3": {
        "label": "of",
        "sub": "\" France\" を予測"
      },
      "r4": {
        "label": "France",
        "sub": "\" is\" を予測"
      },
      "r5": {
        "label": "is",
        "sub": "\" Paris\" を予測"
      },
      "legend": {
        "label": "列: The · capital · of · France · is",
        "sub": "■ 参照可 · □ 遮断"
      },
      "rule": {
        "label": "マスク",
        "sub": "未来のスコア → −∞、softmax で重み 0"
      }
    },
    "edges": {
      "peek": "のぞき見"
    },
    "steps": [
      {
        "title": "1つの文で5つのテスト",
        "text": [
          "学習テキストは \"The capital of France is Paris\"。各位置がテストになります。\"The\" の次は \" capital\"、\"capital\" の次は \" of\"、という具合です。",
          "これが<b>次トークン予測（next-token prediction）</b>で、1文から同時に5つのテストが得られます。"
        ],
        "metrics": [
          {
            "label": "1文からのテスト",
            "value": "5"
          }
        ]
      },
      {
        "title": "ルールがないとカンニングする",
        "text": [
          "\"capital\" が全トークンを参照できるなら、次のトークン \" of\" を見てそのままコピーできます。学習損失はほぼ 0 になりますが、実用的なことは何も学びません。",
          "学習中に答えが見えてしまうのは<b>リーク（leak）</b>です。実際に文章を書くとき、次の単語はまだ存在しません。"
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "学習損失",
            "value": "≈ 0"
          },
          {
            "label": "実用性",
            "value": "なし"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "後ろのトークンをすべて遮断する",
        "text": [
          "softmax の前に、自分より後ろの全トークンのスコアを −∞ にします。e^−∞ = 0 なので重みは 0 になり、それらの value は一切届きません。",
          "これが<b>因果マスク（causal mask）</b>です。各位置は自分自身とそれより前の位置だけを見ます。"
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "未来のスコア",
            "value": "−∞ → 重み 0"
          }
        ]
      },
      {
        "title": "許可された参照の三角形",
        "text": [
          "1行目は1トークン、2行目は2トークン、5行目は全5トークンを見ます。合計 1 + 2 + 3 + 4 + 5 = 15 マス（25マス中）です。",
          "許可されたマスは<b>下三角（lower triangle）</b>を形作り、残りの10マスは遮断されます。"
        ],
        "metrics": [
          {
            "label": "許可",
            "value": "25中 15"
          },
          {
            "label": "遮断",
            "value": "10"
          }
        ]
      },
      {
        "title": "公正なテストを1パスでまとめて実行",
        "text": [
          "マスクがあれば、5つのテストすべてが1パスで<b>並列に</b>走り、カンニングはできません。学習時と、過去のトークンしかない生成時の条件が一致します。",
          "生成時も同じルールです。\" Paris\" はその前の5トークンから計算されます。"
        ],
        "takeaway": "因果マスクにより、答えを見せずに1パスで全位置を同時に学習できる。",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "1パスのテスト数",
            "value": "5"
          },
          {
            "label": "学習損失",
            "value": "公正"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "1,000トークンの学習列があります。因果マスクを使うと、1回の順伝播で何個の次トークンテストが得られますか？",
        "options": [
          "1個（最後のトークンだけ）",
          "約1,000個（各位置につき1個）",
          "1,000,000個（トークンのペアごとに1個）",
          "32個（層ごとに1個）"
        ],
        "why": "各位置が次のトークンを予測し、マスクが各テストを公正に保つため、1パスで約1,000個の予測を採点できます。"
      },
      {
        "q": "モデルの学習から因果マスクを外しました。学習損失は急速に下がりますが、生成結果は支離滅裂です。なぜですか？",
        "options": [
          "学習率が高くなりすぎたから",
          "各位置が予測すべきトークンを見られたため、予測ではなくコピーを学んでしまったから",
          "語彙が小さくなったから",
          "softmax の合計が1にならなくなったから"
        ],
        "why": "マスクがないと attention を通じて答えが漏れます。生成時にはコピーできる未来トークンがないため、覚えた近道が通用しません。"
      }
    ]
  },
  "multi-head": {
    "title": "多くの head、多くの質問",
    "summary": "7B モデルは attention を128次元ずつの32個の head に分けます。そのうち3つが \"The capital of France is\" を別々の理由で同時に見ます。",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "直前の単語"
      },
      "h2": {
        "label": "Head 2",
        "sub": "何が問われているか"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "統合された \"is\"",
        "sub": "32 × 128 = 4,096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "1つの質問では足りない",
        "text": [
          "\"is\" の次を予測するには、直前の単語、何が問われているか、どの国か、といった複数の事実が同時に必要です。",
          "そこで attention は32個の <b>head</b> として動き、それぞれ独自の query・key・value 行列で4,096個の数を128個に射影します。"
        ],
        "metrics": [
          {
            "label": "Head 数",
            "value": "32"
          },
          {
            "label": "各 head",
            "value": "128個"
          },
          {
            "label": "合計",
            "value": "32 × 128 = 4,096"
          }
        ]
      },
      {
        "title": "Head 1: 直前の単語",
        "text": [
          "Head 1 はほぼ常に直前のトークンに重みを置きます。\"is\" からは \"France\" を見ます。",
          "こうした<b>直前トークン head（previous-token head）</b>は、学習済みモデルのほぼすべてに現れます。"
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: 何が問われているか",
        "text": [
          "Head 2 は \"is\" から3語前の \"capital\"（答えが何であるべきか）を振り返ります。",
          "各 head は学習中に<b>特化（specialize）</b>します。誰も質問を割り当てていませんが、損失を下げるために自然と生まれます。"
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3 と残り29個も同時に動く",
        "text": [
          "\" France\" の位置では、head 3 が \"capital\" に結びつけ「フランスの首都」とします。32個すべての head が<b>それぞれの</b>128個の数値上で並列に動きます。",
          "この3つは簡略化した例です。実際の head はもっと複雑で、1つで複数の役割を担うこともよくあります。"
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "答えを1つにまとめ直す",
        "text": [
          "各 head は128個の数値を返します。横に並べて<b>連結（concatenate）</b>すると 32 × 128 = 4,096 に戻り、もう1つの学習済み行列で混ぜ合わせます。",
          "これで \"is\" のベクトルは「フランスの首都が次に来る」という情報を持ち、\" Paris\" を出す準備が整いました。"
        ],
        "takeaway": "多くの小さな head が並列に異なる質問をし、答えを1つのベクトルにまとめる。",
        "metrics": [
          {
            "label": "Head 数 × 次元",
            "value": "32 × 128 = 4,096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "隠れ層の次元が 2,048、head 数が 16 のモデルがあります。各 head の query は何個の数値ですか？",
        "options": [
          "16",
          "128",
          "2,048",
          "32,768"
        ],
        "why": "隠れ層の次元が head に均等に分けられるため、2,048 ÷ 16 = 128 です。"
      },
      {
        "q": "4,096次元の1つの head ではなく、128次元の32個の head を使うのはなぜですか？",
        "options": [
          "大きな1つの head は計算が遅すぎるから",
          "1つの head ではトークンごとに1組の重みしか出せず1つの関係しか追えないが、複数 head なら多くを同時に追えるから",
          "未来のトークンを塞ぐのに head が必要だから",
          "各 head が32層の1つずつを担当するから"
        ],
        "why": "1回の softmax は1パターンの注意しか配分できません。別々の head があれば、直前の語や主語などを同時に参照できます。"
      }
    ]
  }
});
