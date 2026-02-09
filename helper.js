function setContainsCoordinate(set, coordinate) {
  for (const element of set) {
    if (
      Array.isArray(coordinate) &&
      coordinate.length === 2 &&
      coordinate[0] === element[0] &&
      coordinate[1] === element[1]
    ) {
      return true;
    } 
  }
  return false;
}

export { setContainsCoordinate };
