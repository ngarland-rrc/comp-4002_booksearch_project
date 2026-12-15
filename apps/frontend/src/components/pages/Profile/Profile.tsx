import type { FormEvent } from "react";
import "./Profile.css";
import { useProfile } from "../../../hooks/useProfile";
import { useDisplayName } from "../../../hooks/useDisplayName";
import type { BookSummary } from "../../../../../../shared/types/book";
 

function BookDisplay ({ title, books }: { title: string; books: BookSummary[] }) {
    return (
        <section className="profile-section">
            <h2>{title}</h2>
            <ul className="book-grid">
                {books.map((book) => (
                    <li key={book.id} className="book">
                        <img
                            className="book-cover"
                            src={book.cover}
                            alt={`${book.title} Cover Image`}
                        />
                        <p className="book-title">{book.title}</p>
                        <p className="book-author">{book.author}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Profile() {
    const {
        profile,
        favoriteBooks,
        currentlyReading,
        comments,
        draft,
        setDraft,
        loading,
        error,
        addComment,
        deleteComment,
    } = useProfile();
    const { isLoaded, isSignedIn, displayName } = useDisplayName();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        void addComment();
    };

    // Loading profile message
    if (loading || !isLoaded) return <main className="profle"><p>Loading profile...</p></main>

    // Add new error section at the top of the page
    return (
        <main className="profile">
            {error && <p role="alert">{error}</p>}

            <section className="profile-section">
                <div>
                    <h1 className="profile-name">{displayName}</h1>
                    <p className="profile-bio">{profile?.bio}</p>
                </div>
            </section>

            <BookDisplay title="Favorite Books" books={favoriteBooks} />
            <BookDisplay title="Currently Reading" books={currentlyReading} />

            <section className="comment-section">
                <h2>Comments ({comments.length})</h2>

                <form onSubmit={handleSubmit} className="comment-form">
                    <label htmlFor="comment-input" className="visually-hidden">
                        Write a comment
                    </label>
                    <textarea
                        id="comment-input"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder={isSignedIn ? "Write a comment..." : "Sign in to post a comment."}
                        disabled={!isSignedIn}
                        rows={3}
                    />
                    <button type="submit" disabled={!isSignedIn || draft.trim() === ""}>
                        Post comment
                    </button>
                </form>

                {/*Custom message if there are no comments present in comments list*/}
                {comments.length === 0 ? (
                    <p className="empty">No comments yet. Be the first to post one!</p>
                ) : (
                    <ul className="comment-list">
                        {comments.map((c) => (
                            <li key={c.id} className="comment">
                                <div>
                                    <p><strong>{c.authorName ?? "Anonymous"}</strong></p>
                                    <p className="comment-text">{c.text}</p>
                                    <time className="comment-date">{c.createdAt}</time>
                                </div>
                                <button type="button" className="delete-button" onClick={() => deleteComment(c.id)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}