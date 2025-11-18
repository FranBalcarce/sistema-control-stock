import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot
} from 'firebase/firestore'
import { db } from './firebase'

const COLLECTION = 'repuestos'

const parseNumber = (value) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const sanitizeRepuesto = (repuesto) => ({
  nombre: repuesto.nombre?.trim() || '',
  marca: repuesto.marca?.trim() || '',
  modelo: repuesto.modelo?.trim() || '',
  codigo: repuesto.codigo?.trim() || '',
  precio: parseNumber(repuesto.precio),
  stock: Math.max(0, parseNumber(repuesto.stock))
})

const mapSnapshot = (snapshot) =>
  snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }))

export const subscribeToRepuestos = (onData, onError) => {
  const repuestosQuery = query(collection(db, COLLECTION), orderBy('nombre'))
  return onSnapshot(
    repuestosQuery,
    (snapshot) => onData(mapSnapshot(snapshot)),
    (error) => {
      console.error('Error en la suscripción a Firestore:', error)
      onError?.(error)
    }
  )
}

export const createRepuesto = async (repuesto) => {
  const payload = {
    ...sanitizeRepuesto(repuesto),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  }
  const docRef = await addDoc(collection(db, COLLECTION), payload)
  return { id: docRef.id, ...payload }
}

export const updateRepuesto = async (id, repuesto) => {
  const payload = {
    ...sanitizeRepuesto(repuesto),
    updatedAt: serverTimestamp()
  }
  await updateDoc(doc(db, COLLECTION, id), payload)
  return { id, ...payload }
}

export const deleteRepuesto = (id) => deleteDoc(doc(db, COLLECTION, id))

export const updateStock = async (id, stock) => {
  await updateDoc(doc(db, COLLECTION, id), {
    stock: Math.max(0, parseNumber(stock)),
    updatedAt: serverTimestamp()
  })
}


