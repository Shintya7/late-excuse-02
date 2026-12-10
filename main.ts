import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse for being late.
// Two beats: a GPS reroute through a wedding (specific setup) -> now a
// groomsman for a couple never met (escalation) -> deadpan quoted kicker.
const LINE =
  "Sorry I'm late \u2014 my GPS rerouted me through a wedding, and now I'm a groomsman for a couple I've never met. The bride said I clean up nice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
