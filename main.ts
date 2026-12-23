// Author: 书童
import{mkdirSync,writeFileSync}from"node:fs";
mkdirSync("/output",{recursive:true});
const line="Fry the egg in chili crisp, shower with scallions, slide onto hot rice: runny yolk becomes the sauce, crisp edges do the crunch.";
writeFileSync("/output/entry.txt",line+"\n");console.log(`${line.length} chars: ${line}`);
