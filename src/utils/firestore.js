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

const normalizeVariants = (repuesto) => {
  const provided = Array.isArray(repuesto.variantes) ? repuesto.variantes : []
  const hasFallbackData =
    provided.length === 0 &&
    (repuesto.marca || repuesto.codigo || repuesto.precio || repuesto.stock)

  const fallback = hasFallbackData
    ? [{
        marca: repuesto.marca || 'General',
        codigo: repuesto.codigo || '',
        precio: repuesto.precio,
        stock: repuesto.stock
      }]
    : []

  const base = provided.length ? provided : fallback

  const cleaned = base
    .map((variant) => ({
      marca: variant.marca?.trim() || '',
      codigo: variant.codigo?.trim() || '',
      precio: parseNumber(variant.precio),
      stock: Math.max(0, parseNumber(variant.stock))
    }))
    .filter((variant) => variant.marca)

  return cleaned.length
    ? cleaned
    : [{
        marca: 'General',
        codigo: '',
        precio: parseNumber(repuesto.precio),
        stock: Math.max(0, parseNumber(repuesto.stock))
      }]
}

const aggregateFromVariants = (variantes) => {
  const totalStock = variantes.reduce((sum, variant) => sum + (variant.stock || 0), 0)
  const primary = variantes[0] || { marca: '', codigo: '', precio: 0 }

  return {
    stock: totalStock,
    precio: primary.precio || 0,
    marca: primary.marca || '',
    codigo: primary.codigo || ''
  }
}

const buildRepuestoPayload = (repuesto) => {
  const variantes = normalizeVariants(repuesto)
  return {
    nombre: repuesto.nombre?.trim() || '',
    modelo: repuesto.modelo?.trim() || '',
    variantes,
    ...aggregateFromVariants(variantes)
  }
}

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
    ...buildRepuestoPayload(repuesto),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  }
  const docRef = await addDoc(collection(db, COLLECTION), payload)
  return { id: docRef.id, ...payload }
}

export const updateRepuesto = async (id, repuesto) => {
  const payload = {
    ...buildRepuestoPayload(repuesto),
    updatedAt: serverTimestamp()
  }
  await updateDoc(doc(db, COLLECTION, id), payload)
  return { id, ...payload }
}

export const deleteRepuesto = (id) => deleteDoc(doc(db, COLLECTION, id))

