'use strict'
// 1行目に記載している 'use strict' は削除しないでください

// main 内のすべてのボタンを取得
const buttons = document.querySelectorAll("main button");
const omikuzi = ["大吉", "中吉", "吉", "小吉", "凶", "大吉", "中吉", "吉", "小吉", "凶", "大吉", "中吉", "吉", "小吉", "凶", "ハズレ", "当たり！もう一回"];
const omikuzi100 = ["小吉", "末吉", "凶", "凶", "凶", "小吉", "凶", "ハズレ", "ハズレ", "吉", "なにもでなかった..."];
const omikuzi10000 = ["神吉", "超吉", "激レア吉", "大吉", "大吉", "大吉", "ブートキャンプ当選！", "ブートキャンプ当選！"]


// 共通のクリック処理
function showPay(omikuziBtn) {
    const choice = confirm("支払いをしてね！\n\n喜んで払います！ ⇒ OK\n\nえ～～～～いやだ ⇒ キャンセル");
    const resultBox = document.getElementById("result");

    if (choice) {
        const random = omikuziBtn[Math.floor(Math.random() * omikuziBtn.length)];

        //alert("結果は…！");
        let className = "";
        if (random === "大吉") {
            className = "daikichi"
        } else if (random === "凶") {
            className = "minibad"
        } else if (random === "中吉") {
            className = "tyuukichi"
        } else if (random === "ハズレ") {
            className = "hazure"
        } else if (random === "当たり！もう一回") {
            className = "atari"
        } else if (random === "神吉") {
            className = "kamikichi"
        } else if (random === "超吉") {
            className = "tyoukichi"
        } else if (random === "激レア吉") {
            className = "gekireakichi"
        } else if (random === "ブートキャンプ当選！") {
            className = "tousen"
        } else {
            className = "normal"
        }

        resultBox.innerHTML = ` <h2 class="${className}">${random}</h2> `;
    } else {
        alert("ケチ！");
        resultBox.innerHTML = `<h2 class="bad">大凶</h2>`;
    }
}

buttons.forEach(btn => {
    if (btn.classList.contains("btn")) {
        btn.addEventListener("click", () => showPay(omikuzi100));
    } else if (btn.classList.contains("btn5")) {
        btn.addEventListener("click", () => showPay(omikuzi10000));
    } else {
        btn.addEventListener("click", () => showPay(omikuzi));
    }
});


// // すべてのボタンに同じイベントをつける
// function clickEvent(btn) {
//     btn.addEventListener("click", showPay);
// }
// for (let i = 0; i < buttons.length; i++) {
//     clickEvent(buttons[i]);
// }
