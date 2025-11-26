export class Pokemon {
  constructor(data, details = null) {
    this.name = data.name;
    this.url = data.url;
    if (details) {
      this.id = details.id;
      this.image = details.sprites.front_default;
      this.types = details.types.map(t => t.type.name).join(', ');
      this.height = details.height;
      this.weight = details.weight;
    }
  }
}