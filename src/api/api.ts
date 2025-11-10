const BASE_URL = "http://localhost:4000/api";

export const getDiscussions = async () => {
     const res = await fetch("http://localhost:4000/tree");
     if (!res.ok) throw new Error("Failed to load discussions");
     return res.json();
};

export const createDiscussion = async (value: number, token: string) => {
     const res = await fetch(`${BASE_URL}/nodes`, {
          method: "POST",
          headers: {
               "Content-Type": "application/json",
               Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ resultValue: value })
     });
     if (!res.ok) throw new Error("Failed to create discussion");
     return res.json();
};

export const createReply = async (
     parentId: string,
     operation: "ADD" | "SUB" | "MUL" | "DIV",
     rightValue: number,
     token: string
) => {
     const res = await fetch(`${BASE_URL}/nodes`, {
          method: "POST",
          headers: {
               "Content-Type": "application/json",
               Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ parentId, operation, rightValue })
     });

     if (!res.ok) throw new Error("Failed to create reply");
     return res.json();
};
