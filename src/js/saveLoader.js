import read from "./reader";
import json from "./parser";

export default class GameSavingLoader {
  static load() {
    const value = read()
      .then(data => json(data))
      .then((stringData) => JSON.parse(stringData));
    return value;
  }
}
