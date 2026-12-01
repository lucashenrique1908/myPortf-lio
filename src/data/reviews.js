import { addDoc, collection, documentId, getDocs, limit, orderBy, query, serverTimestamp, startAfter } from 'firebase/firestore/lite'
import { firestore } from '../config/firebase'

export const reviewPageSize = 5
const collectionRef = firestore ? collection(firestore, 'reviews') : null

export const reviewsAvailable = Boolean(collectionRef)
export const reviewLimits = { name: 100, comment: 1000 }

export async function fetchReviews(cursor) {
  const constraints = [orderBy('createdAt', 'desc'), orderBy(documentId(), 'desc')]
  if (cursor) constraints.push(startAfter(cursor))
  const snapshot = await getDocs(query(collectionRef, ...constraints, limit(reviewPageSize + 1)))
  const page = snapshot.docs.slice(0, reviewPageSize)
  return {
    reviews: page.map(document => ({ ...document.data(), id: document.id })),
    nextCursor: snapshot.size > reviewPageSize ? page.at(-1) : null,
  }
}

export async function publishReview(review) {
  const document = await addDoc(collectionRef, { ...review, createdAt: serverTimestamp() })
  return { ...review, id: document.id }
}
