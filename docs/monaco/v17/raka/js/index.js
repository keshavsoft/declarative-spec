import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import spec from 'https://keshavsoft.github.io/declarative-spec/json/v9/spec.json' with {type: 'json'};

const showMainKeys = (inDefinitions) => {
    const definitions = JSON.parse(inDefinitions);

    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        mainKey: "select",
        subKey: "optionsOnly",
        data: keys,
        columns: keys,
        targetHtmlId: "mainKeySelect",
        appendPosition: "replace",
        showLog: false
    });
};

const applyMainKeyFromUrl = (inSpecBase) => {
    const mainKey = new URLSearchParams(window.location.search).get("mainKey")?.trim();
    if (!mainKey || !Object.hasOwn(inSpecBase, mainKey)) return;

    const mainKeySelect = document.getElementById("mainKeySelect");
    const showSpecButton = document.getElementById("showSubKeysButtonId");
    if (!mainKeySelect || !showSpecButton) return;

    mainKeySelect.value = mainKey;
    showSpecButton.click();
};

const start = async () => {
    try {
        const editorInstances = await editors(spec);

        showMainKeys(editorInstances?.definitions?.value);

        addListeners(spec, editorInstances);

        applyMainKeyFromUrl(spec);
    } catch (error) {
        console.error(error);
    };
};

start().then();