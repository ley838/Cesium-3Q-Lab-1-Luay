const c = 2.9978 * 10 ** 8;

function calculateRelativisticKinetic() {
    let v = parseFloat(document.getElementById("velocity").value);
    let m = parseFloat(document.getElementById("mass").value);

    let cSquared = c * c;
    let vSquared = v * v;

    let K = (m * cSquared) / Math.sqrt(1 - (vSquared / cSquared));

    let output = `The relativistic kinetic energy is ${K}`;
    document.getElementById("result").innerText = output;
}

