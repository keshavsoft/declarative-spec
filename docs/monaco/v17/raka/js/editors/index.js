import leftEditor from './left/index.js';
import rightEditor from './right/index.js';

const startFunc = async (specBase) => {
    const [definitions, selectedSpecEditor] = await Promise.all([
        leftEditor(specBase),
        rightEditor(specBase)
    ]);

    return { definitions, selectedSpecEditor };
};

export default startFunc;