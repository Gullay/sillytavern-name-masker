// === Name Masker Plugin for SillyTavern ===
(() => {
    const defaultSettings = {
        userEnabled: true,
        charEnabled: true,
        userMask: "🐰",
        charMask: "🦊"
    };

    // 从 localStorage 读取设置
    const settings = JSON.parse(localStorage.getItem("nameMaskerSettings") || "{}");
    Object.assign(settings, defaultSettings);

    // 替换函数
    function replaceNames(node) {
        if (!node) return;
        let html = node.innerHTML;

        if (settings.userEnabled) html = html.replaceAll("{{user}}", settings.userMask);
        if (settings.charEnabled) html = html.replaceAll("{{char}}", settings.charMask);

        node.innerHTML = html;
    }

    // 监听 DOM 变化
    const observer = new MutationObserver((mutations) => {
        mutations.forEach(m => {
            m.addedNodes.forEach(n => {
                if (n.nodeType === 1) replaceNames(n);
            });
        });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    console.log("🎉 Name Masker 插件已加载");

    // 插入设置UI
    function createUI() {
        const container = document.createElement("div");
        container.style = "position:fixed;bottom:10px;right:10px;background:#fff;border:1px solid #ccc;padding:10px;z-index:9999;font-size:14px;";
        container.innerHTML = `
            <label><input type="checkbox" id="nmUserEnable"> 启用 {{user}}</label><br>
            <input type="text" id="nmUserMask" placeholder="🐰" style="width:60px;"><br>
            <label><input type="checkbox" id="nmCharEnable"> 启用 {{char}}</label><br>
            <input type="text" id="nmCharMask" placeholder="🦊" style="width:60px;"><br>
            <button id="nmSaveBtn">保存并应用</button>
        `;
        document.body.appendChild(container);

        // 初始化值
        document.getElementById("nmUserEnable").checked = settings.userEnabled;
        document.getElementById("nmCharEnable").checked = settings.charEnabled;
        document.getElementById("nmUserMask").value = settings.userMask;
        document.getElementById("nmCharMask").value = settings.charMask;

        // 保存按钮
        document.getElementById("nmSaveBtn").addEventListener("click", () => {
            settings.userEnabled = document.getElementById("nmUserEnable").checked;
            settings.charEnabled = document.getElementById("nmCharEnable").checked;
            settings.userMask = document.getElementById("nmUserMask").value || "🐰";
            settings.charMask = document.getElementById("nmCharMask").value || "🦊";
            localStorage.setItem("nameMaskerSettings", JSON.stringify(settings));
            alert("保存成功，刷新聊天即可生效！");
        });
    }

    window.addEventListener("load", createUI);
})();