(() => {
  "use strict";
  // 同一个聊天弹窗，本地命令与第三方对话分开处理。
  const chat = document.getElementById("ai-app-chat-document");
  if (!chat || chat.tagName !== "IFRAME" || document.getElementById("taihua-command")) return;
  const box = chat.parentElement;
  const close = chat.previousElementSibling;
  const bar = document.createElement("div");
  bar.id = "taihua-command";
  const root = bar.attachShadow({mode: "closed"});
  root.innerHTML = '<style>' +
    ':host{display:block;height:48px;box-sizing:border-box;background:white;border-radius:8px 8px 0 0}' +
    'form{height:100%;display:flex;gap:10px;align-items:center;padding:0 40px 0 14px;box-sizing:border-box;border-bottom:1px solid #e6ebf2;font:14px system-ui,sans-serif;color:#475569}' +
    'label{white-space:nowrap;font-size:13px}input{flex:1;min-width:0;padding:6px 9px;border:1px solid #dae0eb;border-radius:7px;color:#1e293b;background:#f7f9fc;font:16px system-ui,sans-serif}' +
    'input:focus{outline:2px solid #8ab4ff}button{cursor:pointer;border:0;background:#edf3ff;color:#1457d5;font-size:19px;line-height:32px;padding:0 12px;border-radius:7px}' +
    '</style><form autocomplete="off"><label for="cmd">快捷输入</label>' +
    '<input id="cmd" type="text" placeholder="输入指令" enterkeyhint="go" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="36">' +
    '<button type="submit" aria-label="执行指令">→</button></form>';
  const input = root.querySelector("input");
  const reset = () => { input.value = ""; input.setCustomValidity(""); };
  input.addEventListener("input", () => input.setCustomValidity(""));
  root.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    if (input.value.trim().toLowerCase() !== "panel") {
      input.setCustomValidity("没有这条指令。聊天请使用下方对话框。");
      input.reportValidity();
      return;
    }
    reset();
    window.location.assign("https://panel.taihua.dpdns.org:8443/t7-room");
  });
  if (close) {
    close.style.zIndex = "1";
    close.addEventListener("click", reset);
  }
  box.style.maxWidth = "100vw";
  box.style.maxHeight = "100dvh";
  box.style.boxSizing = "border-box";
  chat.style.height = "calc(100% - 48px)";
  chat.style.display = "block";
  chat.before(bar);
})();
