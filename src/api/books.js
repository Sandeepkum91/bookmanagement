import { apiClient } from './client'

export async function getBooks() {
  try {
    const { data } = await apiClient.get('/books')
    return Array.isArray(data) ? data : []
  } catch (error) {
    if (error.response?.status === 404) {
      return []
    }
    throw error
  }
}

export async function createBook(book) {
  const { data } = await apiClient.post('/books', book)
  return data
}

export async function updateBook(id, book) {
  const payload = { ...book }
  delete payload._id
  const { data } = await apiClient.put(`/books/${id}`, payload)
  return data
}

export async function deleteBook(id) {
  await apiClient.delete(`/books/${id}`)
  return { id }
}


