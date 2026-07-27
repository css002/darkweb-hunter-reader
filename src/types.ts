export interface Chapter {
  id: number;
  title: string;
  volume: number;
  volumeName: string;
  content: string;
}

export interface Volume {
  id: number;
  name: string;
  dir: string;
  start: number;
  end: number;
}

export interface NovelData {
  volumes: Volume[];
  chapters: Chapter[];
}
