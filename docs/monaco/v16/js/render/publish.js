const STORAGE_KEY = 'declarative-spec:monaco:v12:render';
const CHANNEL_NAME = 'declarative-spec:monaco:v12';

export const publishRender = (payload) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.postMessage(payload);
    channel.close();
};
