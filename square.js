class Square {
  #coordinate;
  #parent;
  #moves;
  #explored;

  constructor(
    coordinate = undefined,
    parent = null,
    moves = undefined,
    explored = false,
  ) {
    this.#coordinate = coordinate;
    this.#parent = parent;
    this.#moves = moves;
    this.#explored = explored;
  }

  get coordinate() {
    return this.#coordinate;
  }

  get parent() {
    return this.#parent;
  }

  get moves() {
    return this.#moves;
  }

  get explored() {
    return this.#explored;
  }

  set parent(newParent) {
    this.#parent = newParent;
  }

  markExplored() {
    this.#explored = true;
  }

  retrieveMoves() {
    const moves = [
      [this.coordinate[0] + 1, this.coordinate[1] + 2],
      [this.coordinate[0] + 1, this.coordinate[1] - 2],
      [this.coordinate[0] - 1, this.coordinate[1] + 2],
      [this.coordinate[0] - 1, this.coordinate[1] - 2],
      [this.coordinate[0] + 2, this.coordinate[1] + 1],
      [this.coordinate[0] + 2, this.coordinate[1] - 1],
      [this.coordinate[0] - 2, this.coordinate[1] + 1],
      [this.coordinate[0] - 2, this.coordinate[1] - 1],
    ];

    const legalMoves = [];
    moves.forEach((move) => {
      if (this.#isInBound(move)) {
        const moveSquare = new Square(move, this.coordinate);
        legalMoves.push(moveSquare);
      }
    });

    this.#moves = legalMoves;
  }

  isSamePlaceAs(square) {
    if (
      this.coordinate.length === square.coordinate.length &&
      this.coordinate[0] === square.coordinate[0] &&
      this.coordinate[1] === square.coordinate[1]
    ) {
      return true;
    } else return false;
  }

  #isInBound(move) {
    if (move[0] < 0 || move[0] > 7 || move[1] < 0 || move[1] > 7) return false;
    else return true;
  }
}

export { Square };
