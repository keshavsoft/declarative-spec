const rightUrl = "./data/data.json";

const startFunc = async () => {
    const response = await fetch(rightUrl);
    if (!response.ok) throw new Error(`Unable to load sample data: ${response.status}`);
    const jsonText = await response.text();

    const editorRight = monaco.editor.create(document.getElementById('editor-right'), {
        value: jsonText,
        language: 'json',
        automaticLayout: true,
        minimap: { enabled: true }
    });

    return editorRight;
};

export default startFunc;
