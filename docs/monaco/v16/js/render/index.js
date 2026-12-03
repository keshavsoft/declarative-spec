import render from 'https://keshavsoft.github.io/json-to-dom/dist/v42/min.js';
import prepareSpec from '../spec/prepare.js';

const renderSelected = ({ spec, data, selectedKey, targetHtmlId }) => {
    const template = spec?.[selectedKey];
    if (!template) throw new Error(`Specification key not found: ${selectedKey}`);

    const preparedSpecs = prepareSpec(template, data);
    const target = document.getElementById(targetHtmlId);
    if (!target) throw new Error(`Render target not found: ${targetHtmlId}`);
    target.replaceChildren();
    console.log("preparedSpecs : ", preparedSpecs);

    preparedSpecs.forEach((jsonSpec) => {
        render({
            jsonSpec,
            targetHtmlId,
            appendPosition: 'append',
            showLog: true
        });
    });

    return preparedSpecs.length;
};

export default renderSelected;
