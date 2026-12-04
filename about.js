const guideButtons = document.querySelectorAll(".guide-buttons button");
const video = document.querySelector("video");

for (const button of guideButtons) {
    button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "false";
        for (const item of guideButtons) {
            const panel = document.getElementById(item.getAttribute("aria-controls"));
            const selected = item === button && open;
            item.setAttribute("aria-expanded", String(selected));
            panel.hidden = !selected;
        }
        if (document.getElementById("film").hidden) video.pause();
    });
}
