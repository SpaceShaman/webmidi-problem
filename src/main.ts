import "./style.css";
import { WebMidi } from "webmidi";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <button id="enable">Enable Web MIDI</button>
`;

function enableWebMidi() {
  WebMidi.enable()
    .then(() => onEnableWebMidi())
    .catch((err) => alert(err));
}

function onEnableWebMidi() {
  console.log("Web MIDI enabled!");
  // Inputs
  WebMidi.inputs.forEach((input) =>
    console.log(input.manufacturer, input.name),
  );

  // Outputs
  WebMidi.outputs.forEach((output) =>
    console.log(output.manufacturer, output.name),
  );
}

document
  .getElementById("enable")
  ?.addEventListener("click", () => enableWebMidi());
