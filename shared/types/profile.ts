export interface ProfileInfo {
    username: string
    bio: string
}

export interface Comment {
    id: number;
    text: string;
    authorName: string | null;
    createdAt: string;
}

export interface CommentView extends Comment {
    displayDate: string;
}