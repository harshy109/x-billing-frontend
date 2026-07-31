// Lightweight toast utility — replaces antd's message API
// No external dependencies, ~1KB vs antd's ~300KB

let toastContainer = null;

function getContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    `;
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

function showToast(type, content, duration = 3000) {
  const container = getContainer();

  const toast = document.createElement("div");
  const colors = {
    success: { bg: "#f0fdf4", border: "#22c55e", text: "#15803d" },
    error: { bg: "#fef2f2", border: "#ef4444", text: "#dc2626" },
    warning: { bg: "#fffbeb", border: "#f59e0b", text: "#d97706" },
    info: { bg: "#eff6ff", border: "#3b82f6", text: "#2563eb" },
  };

  const c = colors[type] || colors.info;

  toast.style.cssText = `
    background: ${c.bg};
    border-left: 4px solid ${c.border};
    color: ${c.text};
    padding: 12px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-family: inherit;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    pointer-events: auto;
    opacity: 0;
    transform: translateX(100%);
    transition: all 0.3s ease;
    max-width: 400px;
  `;

  toast.textContent = content;
  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(0)";
  });

  // Remove after duration
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

export const toast = {
  success: (msg, duration) => showToast("success", msg, duration),
  error: (msg, duration) => showToast("error", msg, duration),
  warning: (msg, duration) => showToast("warning", msg, duration),
  info: (msg, duration) => showToast("info", msg, duration),
};

export default toast;