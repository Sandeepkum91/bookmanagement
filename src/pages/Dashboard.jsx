/* eslint-disable react-hooks/exhaustive-deps */
import { useMemo, useState, useEffect } from "react";
import {
  useBooks,
  useCreateBook,
  useDeleteBook,
  useUpdateBook,
} from "../features/books/queries";
import { PAGE_SIZE, GENRES, STATUSES, COLS } from "../utils/constants";
import BookFilters from "../components/BookFilters";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";
import ConfirmDialog from "../components/ConfirmDialog";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import toast, { Toaster } from "react-hot-toast";
import StatCard from "../components/StatCard";

// const generateDummyBooks = () => {
//   const books = [];
//   const titles = [
//     "The Great Gatsby",
//     "To Kill a Mockingbird",
//     "1984",
//     "Pride and Prejudice",
//     "The Catcher in the Rye",
//     "Lord of the Flies",
//     "The Hobbit",
//     "Harry Potter and the Sorcerer's Stone",
//     "The Chronicles of Narnia",
//     "The Da Vinci Code",
//     "The Alchemist",
//     "The Kite Runner",
//     "Life of Pi",
//     "The Book Thief",
//     "The Help",
//     "Gone with the Wind",
//     "The Color Purple",
//     "Beloved",
//     "The Handmaid's Tale",
//     "The Road",
//     "Dune",
//     "Foundation",
//     "The Martian",
//     "Ready Player One",
//     "The Hunger Games",
//     "The Fault in Our Stars",
//     "Looking for Alaska",
//     "Paper Towns",
//     "An Abundance of Katherines",
//     "The Sun Also Rises",
//     "For Whom the Bell Tolls",
//     "A Farewell to Arms",
//     "The Old Man and the Sea",
//     "Moby Dick",
//     "The Scarlet Letter",
//     "The Great Expectations",
//     "Oliver Twist",
//     "A Tale of Two Cities",
//     "Wuthering Heights",
//     "Jane Eyre",
//     "Frankenstein",
//     "Dracula",
//     "The Picture of Dorian Gray",
//     "The Adventures of Huckleberry Finn",
//     "Tom Sawyer",
//     "Little Women",
//     "Anne of Green Gables",
//     "The Secret Garden",
//     "Alice in Wonderland",
//     "Through the Looking Glass",
//     "The Wind in the Willows",
//     "Peter Pan",
//     "Treasure Island",
//     "Robinson Crusoe",
//     "Gulliver's Travels",
//     "Don Quixote",
//     "War and Peace",
//     "Anna Karenina",
//     "Crime and Punishment",
//     "The Brothers Karamazov",
//     "Les Misérables",
//     "The Hunchback of Notre Dame",
//     "The Count of Monte Cristo",
//     "The Three Musketeers",
//     "Around the World in Eighty Days",
//     "Journey to the Center of the Earth",
//     "Twenty Thousand Leagues Under the Sea",
//     "The Time Machine",
//     "The War of the Worlds",
//     "The Invisible Man",
//     "The Island of Dr. Moreau",
//     "Brave New World",
//     "Fahrenheit 451",
//     "Slaughterhouse-Five",
//     "Catch-22",
//     "One Hundred Years of Solitude",
//     "Love in the Time of Cholera",
//     "The House of the Spirits",
//     "Like Water for Chocolate",
//     "The Shadow of the Wind",
//     "The Name of the Wind",
//     "The Wise Man's Fear",
//     "The Way of Kings",
//     "Words of Radiance",
//     "Oathbringer",
//     "Rhythm of War",
//     "Mistborn",
//     "The Final Empire",
//     "The Well of Ascension",
//     "The Hero of Ages",
//     "The Alloy of Law",
//     "Shadows of Self",
//     "The Bands of Mourning",
//     "The Stormlight Archive",
//     "The Wheel of Time",
//     "The Eye of the World",
//     "The Great Hunt",
//     "The Dragon Reborn",
//     "The Shadow Rising",
//     "The Fires of Heaven",
//     "Lord of Chaos",
//     "A Crown of Swords",
//     "The Path of Daggers",
//     "Winter's Heart",
//     "Crossroads of Twilight",
//     "Knife of Dreams",
//     "The Gathering Storm",
//     "Towers of Midnight",
//     "A Memory of Light",
//   ];

//   const authors = [
//     "F. Scott Fitzgerald",
//     "Harper Lee",
//     "George Orwell",
//     "Jane Austen",
//     "J.D. Salinger",
//     "William Golding",
//     "J.R.R. Tolkien",
//     "J.K. Rowling",
//     "C.S. Lewis",
//     "Dan Brown",
//     "Paulo Coelho",
//     "Khaled Hosseini",
//     "Yann Martel",
//     "Markus Zusak",
//     "Kathryn Stockett",
//     "Margaret Mitchell",
//     "Alice Walker",
//     "Toni Morrison",
//     "Margaret Atwood",
//     "Cormac McCarthy",
//     "Frank Herbert",
//     "Isaac Asimov",
//     "Andy Weir",
//     "Ernest Cline",
//     "Suzanne Collins",
//     "John Green",
//     "Ernest Hemingway",
//     "Herman Melville",
//     "Nathaniel Hawthorne",
//     "Charles Dickens",
//     "Emily Brontë",
//     "Charlotte Brontë",
//     "Mary Shelley",
//     "Bram Stoker",
//     "Oscar Wilde",
//     "Mark Twain",
//     "Louisa May Alcott",
//     "L.M. Montgomery",
//     "Frances Hodgson Burnett",
//     "Lewis Carroll",
//     "Kenneth Grahame",
//     "J.M. Barrie",
//     "Robert Louis Stevenson",
//     "Daniel Defoe",
//     "Jonathan Swift",
//     "Miguel de Cervantes",
//     "Leo Tolstoy",
//     "Fyodor Dostoevsky",
//     "Victor Hugo",
//     "Alexandre Dumas",
//     "Jules Verne",
//     "H.G. Wells",
//     "Aldous Huxley",
//     "Ray Bradbury",
//     "Kurt Vonnegut",
//     "Joseph Heller",
//     "Gabriel García Márquez",
//     "Isabel Allende",
//     "Laura Esquivel",
//     "Carlos Ruiz Zafón",
//     "Patrick Rothfuss",
//     "Brandon Sanderson",
//     "Robert Jordan",
//     "Terry Goodkind",
//     "Terry Brooks",
//     "Raymond E. Feist",
//     "David Eddings",
//     "Robin Hobb",
//     "George R.R. Martin",
//     "Neil Gaiman",
//     "Terry Pratchett",
//     "Ursula K. Le Guin",
//     "Octavia Butler",
//     "Isaac Asimov",
//     "Arthur C. Clarke",
//     "Philip K. Dick",
//     "Robert A. Heinlein",
//     "Orson Scott Card",
//     "Frank Herbert",
//     "Dan Simmons",
//     "Peter F. Hamilton",
//     "Alastair Reynolds",
//     "Iain M. Banks",
//     "China Miéville",
//     "Jeff VanderMeer",
//     "N.K. Jemisin",
//     "Nnedi Okorafor",
//     "Rebecca Roanhorse",
//     "Martha Wells",
//     "Ann Leckie",
//     "Becky Chambers",
//     "Arkady Martine",
//     "Tamsyn Muir",
//     "R.F. Kuang",
//     "Fonda Lee",
//     "Evan Winter",
//     "Shelley Parker-Chan",
//   ];

//   for (let i = 0; i < 100; i++) {
//     books.push({
//       _id: `book_${i + 1}`,
//       title: titles[i % titles.length],
//       author: authors[i % authors.length],
//       genre: GENRES[Math.floor(Math.random() * GENRES.length)],
//       year: Math.floor(Math.random() * 50) + 1970,
//       status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
//     });
//   }

//   return books;
// };

export default function Dashboard() {
  // const data = generateDummyBooks();
  const { data, isLoading, isError, refetch } = useBooks();
  const books = Array.isArray(data) ? data : [];
  const createMutation = useCreateBook();
  const updateMutation = useUpdateBook();
  const deleteMutation = useDeleteBook();

  const [filters, setFilters] = useState({
    search: "",
    genre: "All",
    status: "All",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirm, setConfirm] = useState({ open: false, book: null });

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return books.filter((b) => {
      const matchesSearch = q
        ? b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
        : true;
      const matchesGenre =
        filters.genre === "All" ? true : b.genre === filters.genre;
      const matchesStatus =
        filters.status === "All" ? true : b.status === filters.status;
      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [books, filters]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize);

  useEffect(() => {
    setPage(1);
  }, [filters.search, filters.genre, filters.status]);

  useEffect(() => {
    setPage(1);
  }, [pageSize]);

  function handleFiltersChange(v) {
    setFilters(v);
  }

  function handlePageChange(newPage) {
    if (newPage !== page && newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  }

  function handlePageSizeChange(newPageSize) {
    setPageSize(newPageSize);
  }

  async function handleSubmit(values) {
    try {
      if (editing?._id) {
        await updateMutation.mutateAsync({ id: editing._id, values });
        toast.success("Book updated");
      } else {
        await createMutation.mutateAsync(values);
        toast.success("Book added");
      }
      setFormOpen(false);
      setEditing(null);
    } catch (e) {
     toast.error(e?.response?.data?.message || e.message || "Something went wrong");
    }
  }

  async function handleConfirmDelete() {
    try {
      await deleteMutation.mutateAsync(confirm.book._id);
      toast.success("Book deleted");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setConfirm({ open: false, book: null });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#363636",
            color: "#fff",
          },
        }}
      />

      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                <span className="hidden sm:inline">Book Management</span>
                <span className="sm:hidden">Books</span>
              </h1>
            </div>
            <button
              onClick={() => {
                setEditing(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs sm:text-sm font-medium rounded-lg shadow-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span className="hidden sm:inline">Add Book</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <StatCard
            icon={
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            label="Total Books"
            value={books.length}
            color={{ bg: "bg-blue-100" }}
          />
          <StatCard
            icon={
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            label="Available"
            value={books.filter((b) => b.status === "Available").length}
            color={{ bg: "bg-green-100" }}
          />
          <StatCard
            icon={
              <svg
                className="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            label="Issued"
            value={books.filter((b) => b.status === "Issued").length}
            color={{ bg: "bg-orange-100" }}
          />
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-white/20 mb-4 sm:mb-6">
          <BookFilters value={filters} onChange={handleFiltersChange} />
        </div>
        {isLoading ? (
          <LoadingState message="Loading books..." />
        ) : isError ? (
          <ErrorState
            title="Failed to load books"
            message="There was an error loading your books. Please try again."
            onRetry={refetch}
            retryText="Retry"
          />
        ) : (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 overflow-hidden">
            <BookTable
              rows={rows}
              total={total}
              page={page}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
              onEdit={(b) => {
                setEditing(b);
                setFormOpen(true);
              }}
              onDelete={(b) => setConfirm({ open: true, book: b })}
              columns={COLS}
            />
          </div>
        )}
      </main>

      <BookForm
        open={formOpen}
        initialValues={editing || undefined}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={confirm.open}
        title="Delete Book"
        message={`Are you sure you want to delete "${confirm.book?.title}"?`}
        onCancel={() => setConfirm({ open: false, book: null })}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
