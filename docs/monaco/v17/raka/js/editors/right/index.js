import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (specBase) => {
    const definitionsEditor = new MonacoEditor({
        elementId: 'selectedSpecEditor',
        language: 'json',
        value: JSON.stringify(specBase, null, 4)
    });

    return definitionsEditor.initialize();
};

export default startFunc;
