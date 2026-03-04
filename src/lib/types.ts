export type PostWithRelations = {
  id: string;
  content: string;
  tags: string;
  published: boolean;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  author: {
    id: string;
    name: string | null;
    image: string | null;
    role: string;
  };
  likes: { id: string; userId: string }[];
  _count: {
    comments: number;
    likes: number;
  };
};

export type CommentWithRelations = {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  parentId: string | null;
  createdAt: Date;
  author: {
    id: string;
    name: string | null;
    image: string | null;
  };
  replies: CommentWithRelations[];
};

export type MarketWithRelations = {
  id: string;
  question: string;
  description: string;
  status: string;
  closesAt: Date;
  resolvedAt: Date | null;
  winnerId: string | null;
  createdAt: Date;
  options: MarketOptionWithBets[];
  bets: { id: string; amount: number; optionId: string; userId: string }[];
  _count: {
    bets: number;
  };
};

export type MarketOptionWithBets = {
  id: string;
  label: string;
  marketId: string;
  bets: { id: string; amount: number; userId: string }[];
  _count: {
    bets: number;
  };
};

export type LeaderboardUser = {
  id: string;
  name: string | null;
  image: string | null;
  points: number;
  totalBets: number;
  wins: number;
  winRate: number;
  biggestWin: number;
};

export type NotificationType = {
  id: string;
  type: string;
  message: string;
  link: string;
  read: boolean;
  createdAt: Date;
};
