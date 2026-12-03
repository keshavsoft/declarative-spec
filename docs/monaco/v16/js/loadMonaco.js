let monacoPromise = null;

const startFunc = () => {
    if (window.monaco) return Promise.resolve(window.monaco);
    if (!monacoPromise) {
        require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs' } });
        monacoPromise = new Promise((resolve, reject) => {
            require(['vs/editor/editor.main'], () => resolve(window.monaco), reject);
        });
    }
    return monacoPromise;
};

await startFunc();

export default startFunc;
