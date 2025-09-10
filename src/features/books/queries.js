import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBook, deleteBook, getBooks, updateBook } from '../../api/books'

export function useBooks() {
  return useQuery({
    queryKey: ['books'],
    queryFn: getBooks,
    staleTime: 1000 * 60,
    retry: 1,
  })
}

export function useCreateBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createBook,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  })
}

export function useUpdateBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, values }) => updateBook(id, values),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  })
}

export function useDeleteBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => deleteBook(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  })
}


