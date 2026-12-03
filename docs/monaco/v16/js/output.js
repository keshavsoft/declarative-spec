import renderSelected from './render/index.js';

const STORAGE_KEY = 'declarative-spec:monaco:v12:render';
const CHANNEL_NAME = 'declarative-spec:monaco:v12';
const targetHtmlId = 'dom-render-container';

const readPayload = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
        return null;
    }
};

const showError = (error) => {
    const target = document.getElementById(targetHtmlId);
    target.textContent = '';
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.textContent = `Render failed: ${String(error?.message || error)}`;
    target.append(alert);
};

const renderPayload = (payload) => {
    if (!payload) return;
    try {
        const count = renderSelected({
            spec: payload.spec,
            data: payload.data,
            selectedKey: payload.selectedKey,
            targetHtmlId
        });
        const statusEl = document.getElementById('renderStatus');
        if (statusEl) {
            statusEl.textContent = `Rendered ${count} instance(s) from “${payload.selectedKey}”.`;
        }
    } catch (error) {
        showError(error);
    }
};

renderPayload(readPayload());

if (typeof BroadcastChannel === 'function') {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.addEventListener('message', (event) => renderPayload(event.data));
}
