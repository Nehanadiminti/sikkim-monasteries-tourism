import { useState } from 'react';
import { reviewsAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { formatDate } from '../../utils/helpers';

export default function ReviewSection({ monasteryId, reviews: initial, onReviewAdded }) {
  const { user }          = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setSubmitting(true); setError('');
    try {
      await reviewsAPI.add(monasteryId, { rating, comment });
      setComment(''); setRating(5);
      onReviewAdded();
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to submit');
    } finally { setSubmitting(false); }
  };

  return (
    <div>
      <h3 className="font-heading text-parchment tracking-widest text-sm mb-6 uppercase">
        Visitor Reviews ({initial.length})
      </h3>

      {/* Add Review */}
      {user ? (
        <div className="glass rounded-xl p-5 mb-8">
          <p className="text-parchment/60 text-xs font-body mb-3 tracking-wide">Share your experience</p>
          <div className="flex gap-2 mb-3">
            {[1,2,3,4,5].map(n => (
              <button key={n} onClick={() => setRating(n)}
                className={`text-2xl transition-colors ${n <= rating ? 'text-gold' : 'text-parchment/20'}`}>★</button>
            ))}
          </div>
          <textarea
            rows={3}
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Describe your visit..."
            className="input-dark text-sm resize-none mb-3"
          />
          {error && <p className="text-crimson text-xs mb-2">{error}</p>}
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="bg-gold/90 hover:bg-gold text-dark text-sm font-body px-5 py-2 rounded-full transition-colors disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      ) : (
        <p className="text-parchment/40 text-sm font-body mb-6">
          <a href="/login" className="text-gold hover:underline">Login</a> to leave a review.
        </p>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {initial.length === 0 && (
          <p className="text-parchment/30 text-sm font-body">No reviews yet. Be the first!</p>
        )}
        {initial.map(r => (
          <div key={r.id} className="border-b border-gold/10 pb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-parchment/80 text-sm font-body">{r.user_name}</span>
              <span className="text-parchment/30 text-xs font-body">{formatDate(r.created_at)}</span>
            </div>
            <div className="text-gold text-sm mb-1">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
            {r.comment && <p className="text-parchment/60 text-sm font-body leading-relaxed">{r.comment}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
