const questions = [
  ["第一印象", "訪問前", "約束の5〜10分前に到着し、身だしなみと資料を整えている。", "時間を守ることは、相手の時間を大切にするという最初の意思表示です。"],
  ["第一印象", "受付", "受付では、会社名・氏名・約束の相手を聞き取りやすく伝えている。", "受付の方も大切な相手です。誰に対しても変わらない敬意が人柄を伝えます。"],
  ["所作・配慮", "名刺交換", "名刺は、相手が読みやすく受け取りやすい向きと高さで差し出している。", "名刺交換は儀式ではありません。受け取る相手への気遣いを形にする場面です。"],
  ["所作・配慮", "面談中", "いただいた名刺を、相手にも丁寧さが伝わる向きで机に置いている。", "名刺を大切に扱う所作は、その方自身を大切に扱う姿勢として伝わります。"],
  ["傾聴・理解", "ヒアリング", "解決策を思いついても相手の話を最後まで聴き、理解が合っているか確認している。", "営業は説明する仕事の前に、相手を理解する仕事です。安心して話せる場をつくりましょう。"],
  ["傾聴・理解", "提案", "新しさや自社の都合ではなく、お客様の目的に合う方法を提案している。", "最新が最良とは限りません。相手の目的を果たす提案が、長い信頼につながります。"],
  ["約束・責任", "連絡", "約束した期限に間に合わないと分かったら、期限前に状況と次の連絡時期を伝えている。", "約束を守れない可能性があるときほど、早い一報が信頼を守ります。"],
  ["約束・責任", "ミス発生", "自分側のミスは速やかに伝え、謝罪・対応策・期限を示している。", "信頼は、ミスがないことだけでなく、問題から逃げずに責任を果たす姿勢で深まります。"],
  ["対人姿勢", "会食", "相手の立場に関係なく、挨拶と感謝を言葉にしている。", "相手によって態度を変えないことは、信頼される人の土台です。"],
  ["対人姿勢", "意見の違い", "考えが違うときは、その背景を尋ね、相手の基準を理解してから自分の考えを伝えている。", "共感は同意ではありません。違いの背景を理解しようとする姿勢が、本質的な対話を生みます。"],
  ["所作・配慮", "退出", "面談後もお礼を伝え、最後まで相手に配慮して静かにドアを閉めている。", "印象は、話し始める前から、姿が見えなくなる瞬間まで続いています。"],
  ["信頼の習慣", "面談後", "相手の反応と自分の配慮を振り返り、次に実践する行動を決めている。", "信頼は小さな行動の積み重ねです。振り返りを、次の行動に変えていきましょう。"],
];

const choices = [
  ["いつもできている", 4],
  ["できている", 3],
  ["どちらともいえない", 2],
  ["あまりできていない", 1],
  ["できていない", 0],
];

let current = 0;
let answers = [];
const app = document.getElementById("app");
const brand = '<div class="brand"><span class="brand-mark">和</span><span>WAYUI METHOD</span></div>';

function landing() {
  app.innerHTML = `<main class="shell landing"><header>${brand}</header><section class="hero"><div class="eyebrow">3分でわかる・全12問</div><h1>信頼される人の<br><em>ビジネスマナー診断</em></h1><p class="lead">マナーは、正しい形を覚えるためだけのものではありません。<br>相手を思いやる心が、行動に表れているかを5段階で振り返る診断です。</p><button class="primary" id="start">診断をはじめる <span>→</span></button><p class="note">登録不要・結果はこの画面ですぐに確認できます</p></section><section class="philosophy"><div class="quote-mark">“</div><blockquote>営業は商品を売る前に、<br>自分自身を見られている。</blockquote><div><p>名刺の渡し方、話の聴き方、帰るときのドアの閉め方。<br>小さな所作に「あなたを大切にしています」という気持ちは表れます。</p><div class="signature">和結式 信頼営業メソッド</div></div></section></main>`;
  document.getElementById("start").onclick = quiz;
}

function quiz() {
  const q = questions[current];
  app.innerHTML = `<main class="shell quiz-page"><header class="quiz-header">${brand}<span class="count"><b>${String(current + 1).padStart(2, "0")}</b> / 12</span></header><div class="progress"><i style="width:${((current + 1) / 12) * 100}%"></i></div><section class="question-card"><div class="scene"><span>${q[1]}</span><small>${q[0]}</small></div><p class="question-guide">次の行動は、現在どの程度できていますか？</p><h1>${q[2]}</h1><div class="choices five-level">${choices.map((choice, i) => `<button data-i="${i}"><span class="choice-number">${5 - i}</span><span>${choice[0]}</span><b>→</b></button>`).join("")}</div>${current ? '<button class="back" id="back">← 前の質問へ</button>' : ""}</section><aside class="takeuchi-note"><span>竹内眞司の視点</span><p>${q[3]}</p></aside></main>`;
  document.querySelectorAll(".choices button").forEach((button) => {
    button.onclick = () => {
      answers[current] = Number(button.dataset.i);
      if (current === 11) result();
      else { current += 1; quiz(); }
    };
  });
  if (current) document.getElementById("back").onclick = () => { current -= 1; quiz(); };
}

function result() {
  const groups = {};
  let total = 0;
  questions.forEach((q, i) => {
    groups[q[0]] ??= { score: 0, max: 0 };
    groups[q[0]].max += 4;
    const score = choices[answers[i]][1];
    groups[q[0]].score += score;
    total += score;
  });
  const percent = Math.round((total / 48) * 100);
  const rows = Object.entries(groups).map(([name, value]) => ({ name, percent: Math.round((value.score / value.max) * 100) }));
  const sorted = [...rows].sort((a, b) => a.percent - b.percent);
  const growth = sorted[0];
  const strength = sorted.at(-1);
  const level = percent >= 85
    ? ["信頼を育てる実践者", "型の奥にある『相手を大切にする心』が、日々の行動に表れています。"]
    : percent >= 65
      ? ["信頼の土台がある人", "基本は身についています。いくつかの所作を意識するだけで、安心感がさらに伝わります。"]
      : percent >= 40
        ? ["気づきを行動に変える人", "マナーは才能ではなく習慣です。今日から一つずつ、相手基準の行動へ変えていきましょう。"]
        : ["ここから信頼を積み重ねる人", "気づいた今が出発点です。完璧を目指さず、まず一つの行動を丁寧に続けてみましょう。"];

  app.innerHTML = `<main class="shell result-page">${brand}<section class="result-card"><div class="eyebrow">診断結果</div><div class="score-ring" style="--score:${percent * 3.6}deg"><div><strong>${percent}</strong><span>点</span></div></div><h1>${level[0]}</h1><p class="result-message">${level[1]}</p><div class="insight-grid"><article><span class="insight-icon">◎</span><div><small>あなたの強み</small><h2>${strength.name}</h2><p>自然にできている行動です。これからも大切にしてください。</p></div></article><article><span class="insight-icon growth">↗</span><div><small>次に磨くポイント</small><h2>${growth.name}</h2><p>意識を一つ変えるだけで、相手に伝わる安心感が高まります。</p></div></article></div><section class="categories"><h2>5つの視点</h2>${rows.map((row) => `<div class="bar-row"><span>${row.name}</span><div class="bar"><i style="width:${row.percent}%"></i></div><strong>${row.percent}</strong></div>`).join("")}</section><section class="action-box"><span>今日からの一歩</span><h2>「相手はどう受け取るか」を、一度考えてから行動する</h2><p>正解を覚えるより、相手を観察し、理解しようとすること。それが信頼されるマナーの始まりです。</p></section><button class="secondary" id="reset">もう一度診断する</button></section><footer>マナーは形式ではなく、相手を思いやる心の表現です。</footer></main>`;
  document.getElementById("reset").onclick = () => { current = 0; answers = []; landing(); };
  scrollTo(0, 0);
}

landing();
