import { useContext, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '../../../components/ui/Button/Button'
import { VisitorContext } from '../../../context/VisitorContext'
import { fetchReviews, publishReview, reviewLimits, reviewPageSize, reviewsAvailable } from '../../../data/reviews'
import useLanguage from '../../../hooks/useLanguage'
import './ClientReviews.css'

const ratings = [1, 2, 3, 4, 5]

export default function ClientReviews() {
  const { copy: { reviews: text } } = useLanguage()
  const { reviewRequested, consumeReviewRequest } = useContext(VisitorContext)
  const id = useId()
  const sectionRef = useRef(null)
  const nameRef = useRef(null)
  const sendingRef = useRef(false)
  const loadingRef = useRef(false)
  const [rating, setRating] = useState(0)
  const [published, setPublished] = useState([])
  const [visibleCount, setVisibleCount] = useState(reviewPageSize)
  const [page, setPage] = useState({ reviews: [], nextCursor: null })
  const [initialLoad, setInitialLoad] = useState('loading')
  const [moreStatus, setMoreStatus] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const reviews = [...published, ...page.reviews.filter(review =>
    !published.some(item => item.id === review.id)
  )]
  const hasMore = reviews.length > visibleCount || Boolean(page.nextCursor)
  const isExpanded = visibleCount > reviewPageSize

  useEffect(() => {
    if (confirmation !== 'open') return

    const timer = window.setTimeout(closeConfirmation, 1800)
    function dismissOnEscape(event) {
      if (event.key === 'Escape') closeConfirmation()
    }
    window.addEventListener('keydown', dismissOnEscape)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', dismissOnEscape)
    }
  }, [confirmation])

  function closeConfirmation() {
    setConfirmation(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : 'closing')
  }

  useEffect(() => {
    if (!reviewRequested) return
    const frame = requestAnimationFrame(() => {
      const target = reviewsAvailable ? nameRef.current : sectionRef.current
      target.focus({ preventScroll: true })
      sectionRef.current.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
      consumeReviewRequest()
    })
    return () => cancelAnimationFrame(frame)
  }, [reviewRequested, consumeReviewRequest])

  useEffect(() => {
    if (!reviewsAvailable) return
    let active = true
    fetchReviews().then(result => {
      if (!active) return
      setPage(result)
      setInitialLoad('ready')
    }, () => {
      if (active) setInitialLoad('loadError')
    })
    return () => { active = false }
  }, [attempt])

  async function loadMore() {
    if (loadingRef.current || !hasMore) return
    const nextVisibleCount = visibleCount + reviewPageSize
    if (reviews.length >= nextVisibleCount || !page.nextCursor) {
      setVisibleCount(nextVisibleCount)
      return
    }
    loadingRef.current = true
    setMoreStatus('loading')
    try {
      const result = await fetchReviews(page.nextCursor)
      setPage(current => ({
        reviews: [...current.reviews, ...result.reviews.filter(review =>
          !current.reviews.some(item => item.id === review.id)
        )],
        nextCursor: result.nextCursor,
      }))
      setVisibleCount(nextVisibleCount)
      setMoreStatus(null)
    } catch {
      setMoreStatus('loadError')
    } finally {
      loadingRef.current = false
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (sendingRef.current || !reviewsAvailable) return
    const form = event.currentTarget
    const data = new FormData(form)
    const name = data.get('name').trim()
    const comment = data.get('comment').trim()

    const invalidField = !name || name.length > reviewLimits.name ? 'name'
      : !comment || comment.length > reviewLimits.comment ? 'comment'
      : !ratings.includes(rating) ? 'rating' : null
    if (invalidField) {
      setStatus(invalidField + 'Error')
      form.querySelector(`[name="${invalidField}"]`).focus()
      return
    }

    sendingRef.current = true
    setStatus('submitting')
    try {
      const review = await publishReview({ name, comment, rating })
      setPublished(current => [review, ...current])
      form.reset()
      setRating(0)
      setStatus(null)
      setConfirmation('open')
    } catch {
      setStatus('submitError')
    } finally {
      sendingRef.current = false
    }
  }

  return (
    <section id="client-reviews" ref={sectionRef} tabIndex={-1} className="client-reviews" aria-labelledby={id + '-title'}>
      <h3 id={id + '-title'} className="text-h3">{text.title}</h3>
      <form className="contact-form client-reviews-form" onSubmit={submit} noValidate aria-labelledby={id + '-title'}>
        <fieldset className="client-reviews-fields" disabled={!reviewsAvailable || status === 'submitting'}>
          <div className="contact-field">
            <label htmlFor={id + '-name'}>{text.name}</label>
            <input ref={nameRef} id={id + '-name'} name="name" autoComplete="name" required maxLength={reviewLimits.name} />
          </div>
          <div className="contact-field">
            <label htmlFor={id + '-comment'}>{text.comment}</label>
            <textarea id={id + '-comment'} name="comment" rows={4} required maxLength={reviewLimits.comment} />
          </div>
          <fieldset className="client-reviews-rating">
            <legend>{text.rating}</legend>
            <div className="client-reviews-stars">
              {ratings.map(value => (
                <label className="client-reviews-option" key={value}>
                  <input type="radio" name="rating" value={value} required
                    aria-label={text.stars[value - 1]} checked={rating === value}
                    onChange={() => setRating(value)} />
                  <span aria-hidden="true" className={value <= rating ? 'is-lit' : undefined}>
                    {value <= rating ? '★' : '☆'}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div><Button type="submit">{status === 'submitting' ? text.submitting : text.submit}</Button></div>
        </fieldset>
      </form>
      <p className="client-reviews-status" role="status">{status ? text[status] : ''}</p>
      <p className="client-reviews-status" role="status">
        {!reviewsAvailable ? ''
          : moreStatus ? text[moreStatus]
          : initialLoad !== 'ready' ? text[initialLoad]
          : reviews.length === 0 ? text.noReviews : ''}
      </p>
      {initialLoad === 'loadError' && reviewsAvailable && (
        <Button variant="secondary" onClick={() => {
          setInitialLoad('loading')
          setAttempt(current => current + 1)
        }}>{text.retry}</Button>
      )}
      {reviews.length > 0 && (
        <ul className="client-reviews-list">
          {reviews.slice(0, visibleCount).map(review => (
            <li className={`client-reviews-card${review.id === published[0]?.id ? ' fade-in' : ''}`} key={review.id}>
              <h4>{review.name}</h4>
              <div className="client-reviews-stars" role="img" aria-label={text.outOfFive(review.rating)}>
                {ratings.map(value => (
                  <span key={value} aria-hidden="true" className={value <= review.rating ? 'is-lit' : undefined}>
                    {value <= review.rating ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <p>{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
      {(hasMore || isExpanded) && (
        <div className="client-reviews-more">
          <Button variant="secondary" disabled={moreStatus === 'loading'} onClick={isExpanded ? () => {
            setVisibleCount(reviewPageSize)
            setMoreStatus(null)
          } : loadMore}>
            {isExpanded ? text.less : moreStatus === 'loading' ? text.loading : text.more}
          </Button>
          {isExpanded && hasMore && (
            <Button variant="secondary" onClick={loadMore} disabled={moreStatus === 'loading'}>
              {moreStatus === 'loading' ? text.loading : text.more}
            </Button>
          )}
        </div>
      )}
      {confirmation && createPortal(
        <div className="client-reviews-confirmation-layer" data-state={confirmation} onClick={event => {
          if (event.target === event.currentTarget && confirmation === 'open') closeConfirmation()
        }}>
          <div
            className={`client-reviews-confirmation ${confirmation === 'open' ? 'scale-in-tl' : 'scale-out-tl'}`}
            role="status"
            onAnimationEnd={event => {
              if (event.animationName === 'scale-out-tl') setConfirmation(null)
            }}
          >
            <span className="client-reviews-confirmation-check" aria-hidden="true">✓</span>
            <span>{text.thankYou}</span>
            <span>{text.thankYouDetail}</span>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
