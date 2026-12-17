const startFunc = (specBase, editorInstances) => {
    const showSpecButton = document.getElementById("showSubKeysButtonId");

    showSpecButton.addEventListener("click", () => {
        const select = document.getElementById("mainKeySelect");
        const mainKeyJson = specBase[select.value];

        editorInstances.selectedSpecEditor.setValue(JSON.stringify(mainKeyJson, null, 2));

        jFLocalToInputselectedKeyId(select.value);
    });
};

let jFLocalToInputselectedKeyId = (inValue) => {
    let jVarLocalHtmlId = 'selectedKeyId';
    let jVarLocalselectedKeyId = document.getElementById(jVarLocalHtmlId);

    if (jVarLocalselectedKeyId === null === false) {
        jVarLocalselectedKeyId.innerHTML = inValue;
    };
};

export default startFunc;