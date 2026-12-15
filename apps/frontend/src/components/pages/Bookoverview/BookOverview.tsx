import "./BookOverview.css";
import React, {useState} from "react";
import type { Book } from "../../../../../../shared/types/book";
import { Link } from 'react-router-dom';
import Rating from "../../common/book_rating/Rating";
import type { RatingProps } from "../../common/book_rating/Rating";
import { useBook } from "../../../hooks/useBook";
import { bookService } from "../../../services/bookService";
import { Show, useAuth, useUser } from "@clerk/react";

interface BookStateProps {
  books: Book[];
  setBooks: React.Dispatch<React.SetStateAction<Book[]>>;
}

function BookOverview({
  setBooks, 
  ratings, setRating}: RatingProps & BookStateProps){
  
  const { book, loading, error, setBook } = useBook();

  const [text, setText] = useState("");
  const [formRating, setFormRating] = useState(5);

  const { user } = useUser();
  const { getToken } = useAuth();

  if (loading) {
    return <p>Loading book...</p>;
  }

  if (error || !book) {
    return (
      <div>
        <p>{error ?? "Book not found."}</p>
        <Link to="/">Back to books</Link>
      </div>
    );
  }

   const reviewerName =
    user?.fullName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress ||
    "User";

  const reviews = book.reviews ?? [];

  const addReview = async (e: React.FormEvent) => {
      e.preventDefault();

      if (!text.trim() || !user) return;

      try {
          // Save the review 
          const token = await getToken();

          if (!token) {
              throw new Error("Could not retrieve authentication token.");
          }

          const savedReview = await bookService.addReview(book.id, {
              reviewerName: reviewerName,
              reviewText: text,
              userRating: formRating
          }, token);
          
          // Add the saved review to the displayed reviews
          const updatedReviews = [savedReview, ...reviews];

          const updatedBook: Book = {
              ...book,
              reviews: updatedReviews
          };

          // Updates the current book
          setBook(updatedBook);

          // Updates the parent books array
          setBooks((prevBooks) =>
              prevBooks.map((b) =>
                  b.id === updatedBook.id ? updatedBook : b
              )
          );

          // Update the average rating
          const newAverage =
              updatedReviews.reduce(
                  (sum, review) => sum + review.userRating, 0
              ) / updatedReviews.length;

          setRating(book.id, Math.round(newAverage));

          setText("");
          setFormRating(5);

      } catch (error) {
          console.error("Failed to save review:", error);
      }
};
    return (
    <div className="overview">
      <div className="overview-main">
        <img className="cover_img" src={book.cover} alt={book.title} />
        <div className="overview_text">
          <h2>{book.title}</h2>
          <p className="author">
            By: {book.author}
          </p>
          <div className="static-rating">
            <Rating bookId={book.id} 
              ratings={ratings} 
              setRating={() =>{}}
            />
          </div>
          <p>{book.overview}</p>
          <Link to="/">← Back to books</Link>
        </div>
      </div>

      <section className="review-section">
        <h2>Reviews</h2>
        
        <Show when="signed-in">
          <form onSubmit={addReview} className="comment-form">
            <div className="rating-row">
              <label>Your Rating: </label>
              <div className="static-rating"></div>
              <Rating 
                bookId={book.id} 
                ratings={{[book.id]: formRating}} 
                setRating={(_id, score) => setFormRating(score)} 
              />
            </div>

            <div className="name-row">
              <input
                id="name-input"
                type="text"
                value={reviewerName}
                readOnly
              />
            </div>

            <textarea
              id="review-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a review..."
              rows={3}
            />
            <button type="submit" disabled={!text.trim()}>
              Post review
            </button>
          </form>
        </Show>
        <Show when="signed-out">
          <p>
            Please sign in to leave a review.
          </p>
        </Show>
       
        <div className="review-display-list">
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-card-header">
                <span>{'★'.repeat(review.userRating)}</span>
                <strong> — {review.reviewerName}</strong>
              </div>
              <p>"{review.reviewText}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default BookOverview;
