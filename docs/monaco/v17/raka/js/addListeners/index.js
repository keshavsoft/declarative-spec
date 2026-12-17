import showSubKeysButton from "./showSubKeysButton.js";
import renderButtonId from "./renderButtonId.js";

const startFunc = (specBase, editorInstances) => {

    showSubKeysButton(specBase, editorInstances);
    renderButtonId(editorInstances);
};

export default startFunc;
