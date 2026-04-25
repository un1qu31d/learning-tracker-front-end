export enum Status {
  Completed = "completed",
  InProgress = "in_progress",
  Pending = "pending",
}

export interface Topic {
  id: number;
  title: string;
  description: string;
  status: Status;
  topics?: Topic[];
  units?: Unit[];
  statistics: {
    totalTopics: number;
    completedTopics: number;
    inProgressTopics: number;
    pendingTopics: number;
    totalUnits: number;
    completedUnits: number;
    inProgressUnits: number;
    pendingUnits: number;
  };
}

export interface Unit {
  id: number;
  title: string;
  description: string;
  status: Status;
  units?: Unit[];
  statistics: {
    totalUnits: number;
    completedUnits: number;
    inProgressUnits: number;
    pendingUnits: number;
  };
}
