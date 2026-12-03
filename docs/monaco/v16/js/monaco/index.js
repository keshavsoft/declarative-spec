import "../loadMonaco.js";
import leftLoad from "./left/index.js";
import rightLoad from "./right/index.js";

const startFunc = async () => {
    const [editorLeft, editorRight] = await Promise.all([
        leftLoad(),
        rightLoad()
    ]);

    return { editorLeft, editorRight };
};

export default startFunc;
