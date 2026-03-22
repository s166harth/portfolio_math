import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import { PaperGrain } from './components/PaperGrain';
import { Home } from './pages/Home';
import { MathPage } from './pages/MathPage';
import { ProjectDetail } from './pages/ProjectDetail';
import { BooksPage } from './pages/BooksPage';
import { BookDetail } from './pages/BookDetail';
import { ConversationsPage } from './pages/ConversationsPage';
import { ConversationDetail } from './pages/ConversationDetail';

function Layout({ children }) {
  return (
    <>
      <PaperGrain />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/math" element={<MathPage />} />
          <Route path="/math/:id" element={<ProjectDetail />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/conversations" element={<ConversationsPage />} />
          <Route path="/conversations/:id" element={<ConversationDetail />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
