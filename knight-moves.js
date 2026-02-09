import { Square } from "./square.js";
import { setContainsCoordinate } from "./helper.js";

function knightMoves(start, goal) {
  const queue = [];
  const explored = new Set();

  // Create a new Square instance using the start coordinate
  const startingSquare = new Square(start);
  const endSquare = new Square(goal);
  queue.push(startingSquare);

  let currentSquare;

  // Use BFS to find the shortest path to the goal
  while (queue.length !== 0) {
    // Dequeue the first square
    currentSquare = queue.shift();

    // Check whether the square dequeued is the goal
    if (currentSquare.isSamePlaceAs(endSquare)) break;

    // If not, get all possible legal moves
    currentSquare.retrieveMoves();
    // And mark current square as explored
    explored.add(currentSquare.coordinate);

    // Add each legal move of the current square to the queue
    currentSquare.moves.forEach((move) => {
      if (!setContainsCoordinate(explored, move.coordinate)) {
        move.parent = currentSquare;
        queue.push(move);
      }
    });
  }

  // Trace back to the parents and build a path along the way
  const shortestPath = [currentSquare.coordinate];

  while (true) {
    shortestPath.push(currentSquare.parent.coordinate);
    if (currentSquare.parent.isSamePlaceAs(startingSquare)) break;
    currentSquare = currentSquare.parent;
  }

  shortestPath.reverse();

  console.log(
    `You made it in ${shortestPath.length - 1} moves! Here's your path: `,
  );
  shortestPath.forEach((coordinate) => console.log(coordinate));

  return shortestPath;
}

export { knightMoves };
