import { Fish } from "./class/fish.js";
import { SPECIES } from "./data/model/species.js";

const cherry1 = new Fish(SPECIES.SHRIMP.cherryShrimp());
const cherry2 = new Fish(SPECIES.SHRIMP.cherryShrimp());
const cherry3 = new Fish(SPECIES.SHRIMP.cherryShrimp());
const cherry4 = new Fish(SPECIES.SHRIMP.cherryShrimp());
const cherry5 = new Fish(SPECIES.SHRIMP.cherryShrimp());
const cherry6 = new Fish(SPECIES.SHRIMP.cherryShrimp());
console.table([cherry1.body, cherry2.body, cherry3.body, cherry4.body, cherry5.body, cherry6.body]);
