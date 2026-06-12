let cookies = 0;
let total = 0;
let cpc = 1;
let cps = 0;
let shopCreated = false;

const items = {
    cursor: {
        name: "Curseur",
        desc: "+0.5 cps",
        owned: 0,
        base: 15,
        dCpc: 0,
        dCps: 0.5
    },

    grandma: {
        name: "Grand-mère",
        desc: "+1 cps",
        owned: 0,
        base: 100,
        dCpc: 0,
        dCps: 1
    },

    farm: {
        name: "Ferme",
        desc: "+32 cps",
        owned: 0,
        base: 1100,
        dCpc: 0,
        dCps: 32
    },
    sahur: {
        name: "tung tung sahur",
        desk: "",
        owned: 0,
        base: 6700,
        dCpc: 0,
        dCps: 67
    },

    mine: {
        name: "Mine",
        desc: "+64 cps",
        owned: 0,
        base: 12000,
        dCpc: 0,
        dCps: 64
    }

};

function saveGame() {
    const save = {
        cookies,
        total,
        cpc,
        cps,
        items: {}
    };

    for (const id in items) {
        save.items[id] = items[id].owned;
    }

    localStorage.setItem("cookieSave", JSON.stringify(save));
}

function loadGame() {
    const save = JSON.parse(localStorage.getItem("cookieSave"));

    if (!save) return;

    cookies = save.cookies || 0;
    total = save.total || 0;

    for (const id in items) {
        if (save.items[id] !== undefined) {
            items[id].owned = save.items[id];
        }
    }

    // Пересчёт cps и cpc
    cpc = 1;
    cps = 0;

    for (const id in items) {
        cpc += items[id].dCpc * items[id].owned;
        cps += items[id].dCps * items[id].owned;
    }

    update();
}

const cost = id =>
    Math.ceil(items[id].base * Math.pow(1.15, items[id].owned));

const fmt = n =>
    n >= 1e6
        ? (n / 1e6).toFixed(1) + "M"
        : n >= 1e3
        ? (n / 1e3).toFixed(1) + "K"
        : Math.floor(n);

function click_() {
    cookies += cpc;
    total += cpc;

    const cookie = document.querySelector(".cookie");

    cookie.classList.remove("bounce");
    void cookie.offsetWidth;
    cookie.classList.add("bounce")

    update();
    float_("+" + cpc);
}

function float_(txt) {
    const el = document.createElement("span");

    el.className = "float";
    el.textContent = txt;
    el.innerHTML += '<img src="money.png">';

    el.style.left = (25 + Math.random() * 50) + "%";

    document.getElementById("floats").appendChild(el);

    setTimeout(() => el.remove(), 900);
}

function buy(id) {
    const c = cost(id);

    if (cookies < c) return;

    cookies -= c;
    items[id].owned++;

    cpc = 1;
    cps = 0;

    for (const k in items) {
        cpc += items[k].dCpc * items[k].owned;
        cps += items[k].dCps * items[k].owned;
    }

    update();
}

function update() {
    document.getElementById("count").innerHTML =
        fmt(cookies) + " <span>cookies</span>";

    document.getElementById("total").textContent = fmt(total);
    document.getElementById("cps").textContent = cps;
    document.getElementById("cpc").textContent = cpc;

    for (const id in items) {
        document.getElementById("o" + id).textContent =
            items[id].owned;

        document.getElementById("c" + id).innerHTML =
            '<img src="money.png">' + " " +fmt(cost(id));

        document.querySelector(
            `button[onclick="buy('${id}')"]`
        ).disabled = cookies < cost(id);
    }
}

function createShop() {
    const shop = document.getElementById("shop");

    if (!shopCreated) {
        for (const id in items) {
            const item = items[id];

            shop.innerHTML += `
                <button class="new-button" onclick="buy('${id}')">
                    <div>
                        <h2>${item.name}</h2>
                        <h3 id="c${id}">
                            <img src="money.png"> ${item.base}
                        </h3>
                    </div>
                    <div>
                        <h1 id="o${id}">${item.owned}</h1>
                    </div>
                </button>
            `;
        }

        shopCreated = true;
    }
}

setInterval(() => {
    if (cps > 0) {
        cookies += cps;
        total += cps;
        update();
    }
}, 1000);


setInterval(() => {
    saveGame();
}, 10000);

createShop();
loadGame();
update();