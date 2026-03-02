import "./style.css";
import { WebMidi } from "webmidi";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <button id="enable">Enable Web MIDI</button>
`;

function enableWebMidi() {
  console.log("Enabling WebMidi...");
  WebMidi.enable()
    .then(() => onEnableWebMidi())
    .catch((err) => {
      console.error("Enable failed:", err);
    });
}

function onEnableWebMidi() {
  console.log("Web MIDI enabled!");

  WebMidi.inputs.forEach((input) =>
    console.log(input.manufacturer, input.name),
  );

  WebMidi.outputs.forEach((output) =>
    console.log(output.manufacturer, output.name),
  );
}

document
  .getElementById("enable")
  ?.addEventListener("click", () => enableWebMidi());
