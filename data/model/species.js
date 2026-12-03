import { getRandom } from "./getRandom.js";

export const SPECIES = {
   SHRIMP: {
      cherryShrimp() {
         return {
            info: {
               sellValue: getRandom(5, 100),
               currentAquarium: 1,
               name: "silly shrimp",
            },
            body: {
               type: "Cherry Shrimp",
               gender: getRandom(0, 1),
               canSelfBreed: false,
               babiesAmount: getRandom(20, 30),
               health: getRandom(0, 100),
               length: getRandom(1, 4),
               swimSpeed: getRandom(1, 100),
               amountActive: getRandom(1, 100),
               color: "red",
            },
            needs: {
               ph: 7,
               temperature: 23,
               hunger: 20,
               waterQuality: 20,
            },
         };
      },
   },
};
