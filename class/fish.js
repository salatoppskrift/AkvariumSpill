import { FISH } from "../data/model/fish.js";

export class Fish {
   constructor(data) {
      const fishTemplate = structuredClone(FISH);
      this.info = fishTemplate.info;
      this.body = fishTemplate.body;
      this.needs = fishTemplate.needs;

      Object.assign(this.info, data.info);
      Object.assign(this.body, data.body);
      Object.assign(this.needs, data.needs);
   }
}
