import React, { createContext, useContext, useState } from 'react';

export type WorkoutSet = {
  id: string;
  weight: string;
  reps: string;
  completed: boolean;
};

export type Exercise = {
  id: string;
  name: string;
  sets: WorkoutSet[];
};

export type Workout = {
  id: string;
  startTime: Date;
  endTime?: Date;
  exercises: Exercise[];
};

type WorkoutContextType = {
  workout: Workout | null;
  history: Workout[];
  startWorkout: () => void;
  finishWorkout: () => void;
  addExercise: (name: string) => void;
  addSet: (exerciseId: string) => void;
  updateSet: (exerciseId: string, setId: string, field: 'weight' | 'reps', value: string) => void;
  toggleSetCompletion: (exerciseId: string, setId: string) => void;
  removeExercise: (exerciseId: string) => void;
  removeSet: (exerciseId: string, setId: string) => void;
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2);

export function WorkoutProvider({ children }: { children: React.ReactNode }) {
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [history, setHistory] = useState<Workout[]>([]);

  const startWorkout = () => {
    setWorkout({
      id: generateId(),
      startTime: new Date(),
      exercises: [],
    });
  };

  const finishWorkout = () => {
    if (workout) {
      setHistory((prev) => [
        { ...workout, endTime: new Date() },
        ...prev,
      ]);
    }
    setWorkout(null);
  };

  const addExercise = (name: string) => {
    if (!workout) return;
    const newExercise: Exercise = {
      id: generateId(),
      name,
      sets: [],
    };
    setWorkout({
      ...workout,
      exercises: [...workout.exercises, newExercise],
    });
  };

  const addSet = (exerciseId: string) => {
    if (!workout) return;
    setWorkout((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        exercises: prev.exercises.map((ex) => {
          if (ex.id === exerciseId) {
            // Find last set values to copy
            const lastSet = ex.sets[ex.sets.length - 1];
            return {
              ...ex,
              sets: [
                ...ex.sets,
                {
                  id: generateId(),
                  weight: lastSet ? lastSet.weight : '',
                  reps: lastSet ? lastSet.reps : '',
                  completed: false,
                },
              ],
            };
          }
          return ex;
        }),
      };
    });
  };

  const updateSet = (exerciseId: string, setId: string, field: 'weight' | 'reps', value: string) => {
    if (!workout) return;
    setWorkout((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        exercises: prev.exercises.map((ex) => {
          if (ex.id === exerciseId) {
            return {
              ...ex,
              sets: ex.sets.map((set) => {
                if (set.id === setId) {
                  return { ...set, [field]: value };
                }
                return set;
              }),
            };
          }
          return ex;
        }),
      };
    });
  };

  const toggleSetCompletion = (exerciseId: string, setId: string) => {
    if (!workout) return;
    setWorkout((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        exercises: prev.exercises.map((ex) => {
          if (ex.id === exerciseId) {
            return {
              ...ex,
              sets: ex.sets.map((set) => {
                if (set.id === setId) {
                  return { ...set, completed: !set.completed };
                }
                return set;
              }),
            };
          }
          return ex;
        }),
      };
    });
  };

  const removeExercise = (exerciseId: string) => {
    if (!workout) return;
    setWorkout((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        exercises: prev.exercises.filter((ex) => ex.id !== exerciseId),
      };
    });
  };

  const removeSet = (exerciseId: string, setId: string) => {
    if (!workout) return;
    setWorkout((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        exercises: prev.exercises.map((ex) => {
          if (ex.id === exerciseId) {
            return {
              ...ex,
              sets: ex.sets.filter((set) => set.id !== setId),
            };
          }
          return ex;
        }),
      };
    });
  };

  return (
    <WorkoutContext.Provider
      value={{
        workout,
        history,
        startWorkout,
        finishWorkout,
        addExercise,
        addSet,
        updateSet,
        toggleSetCompletion,
        removeExercise,
        removeSet,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkout() {
  const context = useContext(WorkoutContext);
  if (context === undefined) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
}
