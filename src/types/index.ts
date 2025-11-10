export interface User {
  id: string;
  username: string;
}

export interface TreeNode {
  id: string;
  userId: string;
  username?: string;
  parentId: string | null;
  operation: 'ADD' | 'SUB' | 'MUL' | 'DIV' | null;
  rightValue: number | null;
  resultValue: number;
  createdAt: string;
  createdBy: User;
  children?: TreeNode[];
}
