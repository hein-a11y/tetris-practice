"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Player = "X" | "O";

const Square = ({
  value,
  onClick,
  disabled,
}: {
  value: Player | null;
  onClick: () => void;
  disabled: boolean;
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex h-24 w-24 items-center justify-center rounded-lg border bg-card text-6xl font-bold shadow-sm transition-colors hover:bg-secondary/50 disabled:cursor-not-allowed disabled:opacity-60 lg:h-28 lg:w-28",
        value === "X" ? "text-accent" : "text-primary"
      )}
      aria-label={`Square ${value || "empty"}`}
    >
      {value}
    </button>
  );
};

const calculateWinner = (
  squares: (Player | null)[]
): Player | "Draw" | null => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  if (squares.every((square) => square !== null)) {
    return "Draw";
  }

  return null;
};

export default function Home() {
  const [board, setBoard] = useState<(Player | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const winner = calculateWinner(board);

  const handleClick = (i: number) => {
    if (winner || board[i]) {
      return;
    }
    const newBoard = board.slice();
    newBoard[i] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const handleNewGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const getStatusMessage = () => {
    if (winner) {
      return winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`;
    } else {
      return `Next player: ${isXNext ? "X" : "O"}`;
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 font-body">
      <Card className="w-full max-w-sm sm:max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight sm:text-4xl">
            Noughts and Crosses
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="text-xl font-medium text-muted-foreground">
            {getStatusMessage()}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {board.map((value, i) => (
              <Square
                key={i}
                value={value}
                onClick={() => handleClick(i)}
                disabled={!!winner || !!value}
              />
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-center p-4 sm:p-6">
          <Button onClick={handleNewGame} size="lg" className="w-full">
            New Game
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
