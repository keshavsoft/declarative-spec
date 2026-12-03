let editorLeft;
let editorRight;

export const setEditors = (editors) => {
    editorLeft = editors.editorLeft;
    editorRight = editors.editorRight;
};

export const getEditors = () => ({ editorLeft, editorRight });
