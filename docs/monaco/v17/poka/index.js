const startFunc = () => {
    try {
        const transferId = new URLSearchParams(window.location.search).get("transferId");
        if (!transferId) return;

        const channel = new BroadcastChannel("raka-poka");

        channel.addEventListener("message", ({ data }) => {
            if (data?.type !== "render" || data.transferId !== transferId) return;

            try {
                window.ks.jsonToDom.appendToDom({
                    jsonSpec: data.json,
                    targetHtmlId: "dom-render-container",
                    appendPosition: "replace"
                });
            } catch (error) {
                console.error("Unable to render JSON from Raka:", error);
            }
        });

        channel.postMessage({ type: "poka-ready", transferId });
    } catch (error) {
        console.error(error);
    };
};

startFunc();
