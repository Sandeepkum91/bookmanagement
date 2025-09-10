# 📚 Book Management Dashboard

A modern, responsive React.js dashboard for managing books with full CRUD operations, built with Vite, Tailwind CSS, and Formik.

## ✨ Features

### 🏠 Dashboard
- **Book List Display**: Table/grid view showing all books with pagination
- **Book Information**: Title, Author, Genre, Published Year, and Status (Available/Issued)
- **Statistics Cards**: Total books, Available books, and Issued books count
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🔍 Search & Filter
- **Search Functionality**: Search by book title or author name
- **Genre Filter**: Filter books by genre (Fiction, Non-fiction, Sci-Fi, Fantasy, etc.)
- **Status Filter**: Filter by availability status (Available/Issued)
- **Real-time Results**: Instant filtering and search results

### 📄 Pagination
- **Dynamic Page Size**: Choose 5, 10, 25, 50, or 100 books per page
- **Navigation Controls**: Previous/Next buttons with page indicators
- **Serial Numbers**: Sequential row numbering across all pages
- **Results Counter**: Shows "Showing X to Y of Z results"

### ➕ Add/Edit Books
- **Modal Form**: Clean, user-friendly form for adding/editing books
- **Form Validation**: Real-time validation using Formik and Yup
- **Required Fields**: Title, Author, Genre, Year, and Status
- **Error Handling**: Visual feedback for validation errors

### 🗑️ Delete Books
- **Confirmation Dialog**: Safety confirmation before deletion
- **Toast Notifications**: Success/error messages for all operations
- **Optimistic Updates**: Immediate UI updates with proper error handling

### 🎨 UI/UX Features
- **Modern Design**: Glassmorphism effects with gradient backgrounds
- **Loading States**: Skeleton loaders and spinners during data fetching
- **Error States**: User-friendly error messages with retry functionality
- **Mobile Responsive**: Optimized for all screen sizes
- **Smooth Animations**: Hover effects and transitions throughout

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Form Management**: Formik + Yup validation
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Routing**: React Router DOM
- **API**: CRUDCRUD.com (Mock REST API)

## 📦 Installation

### Prerequisites
- Node.js (v22)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bookMangement
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=https://crudcrud.com/api/your-api-key
   ```
   
   **Note**: Replace `your-api-key` with your actual CRUDCRUD.com API key. If not provided, the app will use a demo endpoint.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔧 Configuration

### API Configuration
The app uses CRUDCRUD.com as a mock API. To set up your own API:

1. Get your API key from [CRUDCRUD.com](https://crudcrud.com)
2. Update the `.env` file with your API key
3. The app will automatically use your endpoint







## 📞 Support



---