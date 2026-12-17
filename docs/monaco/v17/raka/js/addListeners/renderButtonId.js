const startFunc = (editorInstances) => {
    const renderButton = document.getElementById("renderButtonId");

    renderButton.addEventListener("click", () => {
        const channel = new BroadcastChannel("raka-poka");
        const transferId = crypto.randomUUID();
        let json;
        let timeoutId;

        const onPokaMessage = ({ data }) => {
            if (data?.type !== "poka-ready" || data.transferId !== transferId) return;

            channel.postMessage({
                type: "render",
                transferId,
                json
            });

            cleanup();
        };

        const cleanup = () => {
            window.clearTimeout(timeoutId);
            channel.removeEventListener("message", onPokaMessage);
            channel.close();
        };

        try {
            json = JSON.parse(editorInstances.selectedSpecEditor.getValue());
            const pokaUrl = new URL("../poka/", window.location.href);
            pokaUrl.searchParams.set("transferId", transferId);

            channel.addEventListener("message", onPokaMessage);
            timeoutId = window.setTimeout(() => {
                cleanup();
                console.error("Poka did not become ready in time.");
            }, 15000);

            const pokaWindow = window.open(pokaUrl.href, "_blank");
            if (!pokaWindow) {
                cleanup();
                console.error("The browser blocked the Poka tab.");
            }
        } catch (error) {
            cleanup();
            console.error("Unable to send JSON to Poka:", error);
        }
    });
};

export default startFunc;
