"use client";

import { toast } from "sonner";
import { Button, Card } from "@/shared";
import { useCounter } from "../model/useCounter";
import { Tooltip } from "@mui/material";

interface CounterProps {
  initialValue?: number;
}

export function Counter({ initialValue = 0 }: CounterProps) {
  const { count, increment, decrement, reset } = useCounter(initialValue);

  const handleReset = () => {
    reset();
    toast.success("Лічильник скинутий на 0");
  };

  return (
    <Card padding="lg" shadow="lg" rounded="lg">
      <div className="flex flex-col items-center gap-lg">
        <h2 className="text-2xl font-bold text-secondary-900">Counter</h2>
        <div className="text-4xl font-bold text-primary-600">{count}</div>
        <div className="flex gap-md">
          <Button onClick={decrement} variant="secondary" size="md">
            −
          </Button>
          <Tooltip placement="top" title="Reset counter to initial value">
            <Button onClick={handleReset} variant="secondary" size="md">
              Reset
            </Button>
          </Tooltip>
          <Button onClick={increment} variant="primary" size="md">
            +
          </Button>
        </div>
      </div>
    </Card>
  );
}
