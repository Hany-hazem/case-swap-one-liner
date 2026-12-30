// Byte golf entry: swap the case of every ASCII letter, leave all other bytes as they came.
const fs = require("fs");
const swap = (b) => (b > 64 && b < 91 ? b + 32 : b > 96 && b < 123 ? b - 32 : b);
function run() {
  const name = fs.readdirSync("/input")[0];
  const data = fs.readFileSync("/input/" + name);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", Buffer.from(Array.from(data, swap)));
}
run();
